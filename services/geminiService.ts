import { GoogleGenAI, Type } from "@google/genai";
import type { CarDetails, FeatureDetails } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const variantsSchema = {
    type: Type.OBJECT,
    properties: {
        variants: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of sub-models or trim levels for the specified car (e.g., 'Base', 'Sport', 'Touring', 'GT'). If no specific variants exist, return a single item array with the model name."
        }
    },
    required: ["variants"]
};


const carDetailsSchema = {
    type: Type.OBJECT,
    properties: {
        year: { type: Type.INTEGER, description: "The manufacturing year of the car." },
        make: { type: Type.STRING, description: "The manufacturer of the car." },
        model: { type: Type.STRING, description: "The model name of the car, including the variant/trim." },
        summary: { type: Type.STRING, description: "A brief, engaging summary of the car." },
        engineSpecs: {
            type: Type.OBJECT,
            properties: {
                type: { type: Type.STRING, description: "Engine type and displacement (e.g., '2.0L Turbocharged I4')." },
                horsepower: { type: Type.STRING, description: "Peak horsepower (e.g., '255 hp')." },
                torque: { type: Type.STRING, description: "Peak torque (e.g., '295 lb-ft')." },
            },
            required: ["type", "horsepower", "torque"]
        },
        performance: {
            type: Type.OBJECT,
            properties: {
                zeroToSixty: { type: Type.STRING, description: "0-60 mph or 0-100 km/h acceleration time (e.g., '5.4 seconds')." },
                topSpeed: { type: Type.STRING, description: "The top speed of the car (e.g., '155 mph')." },
            },
            required: ["zeroToSixty", "topSpeed"]
        },
        drivetrain: { type: Type.STRING, description: "The drive type of the car (e.g., 'AWD', 'FWD', 'RWD')." },
        wheelSpecs: {
            type: Type.OBJECT,
            properties: {
                tireSize: { type: Type.STRING, description: "Standard tire size for the base model (e.g., '225/45R18')." },
                rimSize: { type: Type.STRING, description: "Standard rim size for the base model (e.g., '18x8J')." },
                boltPattern: { type: Type.STRING, description: "Wheel bolt pattern (e.g., '5x112')." },
            },
            required: ["tireSize", "rimSize", "boltPattern"]
        },
        keyFeatures: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of 3-5 standout features or technologies."
        },
        pros: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of 3 key strengths or advantages."
        },
        cons: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of 3 key weaknesses or disadvantages."
        },
    },
    required: ["year", "make", "model", "summary", "engineSpecs", "performance", "drivetrain", "wheelSpecs", "keyFeatures", "pros", "cons"]
};

const featureDetailsSchema = {
    type: Type.OBJECT,
    properties: {
        year: { type: Type.INTEGER, description: "The manufacturing year of the car." },
        make: { type: Type.STRING, description: "The manufacturer of the car." },
        model: { type: Type.STRING, description: "The model name of the car, including the variant/trim." },
        summary: { type: Type.STRING, description: "A brief summary focusing on the car's key technology and comfort features." },
        exteriorFeatures: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of notable exterior features (e.g., 'LED Headlights', 'Panoramic Sunroof', '19-inch Alloy Wheels')."
        },
        interiorFeatures: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of notable interior features (e.g., 'Leather Upholstery', 'Heated and Ventilated Seats', 'Ambient Lighting')."
        },
        safetyFeatures: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of key safety and driver-assistance features (e.g., 'Adaptive Cruise Control', 'Blind Spot Monitoring', 'Automatic Emergency Braking')."
        },
        infotainmentFeatures: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of infotainment and connectivity features (e.g., '12-inch Touchscreen Display', 'Apple CarPlay & Android Auto', 'Premium Sound System')."
        },
    },
    required: ["year", "make", "model", "summary", "exteriorFeatures", "interiorFeatures", "safetyFeatures", "infotainmentFeatures"]
};

export const fetchCarVariants = async (year: string, make: string, model: string): Promise<string[]> => {
    const prompt = `List all available sub-models, trims, or variants for the ${year} ${make} ${model}. Your response MUST be in JSON format, adhering to the provided schema. Do not include any text before or after the JSON object.`;
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: variantsSchema,
            },
        });
        const jsonText = response.text.trim();
        const variantsData = JSON.parse(jsonText);
        return variantsData.variants || [];
    } catch (error) {
        console.error("Error fetching car variants from Gemini API:", error);
        throw new Error("Failed to retrieve car variants.");
    }
};


export const fetchCarDetails = async (year: string, make: string, model: string, variant: string): Promise<CarDetails> => {
    const prompt = `You are an expert automotive analyst. Provide detailed information for the following car: ${year} ${make} ${model} (variant: ${variant}). Your response MUST be in JSON format, adhering to the provided schema. Do not include any text before or after the JSON object, and do not use markdown.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: carDetailsSchema,
            },
        });

        const jsonText = response.text.trim();
        const carData: CarDetails = JSON.parse(jsonText);
        return carData;
    } catch (error) {
        console.error("Error fetching car details from Gemini API:", error);
        throw new Error("Failed to retrieve car details. The model may not have information for this specific car or there was an API error.");
    }
};

export const fetchFeatureDetails = async (year: string, make: string, model: string, variant: string): Promise<FeatureDetails> => {
    const prompt = `You are an expert automotive analyst. Provide a list of key features for the ${year} ${make} ${model} (variant: ${variant}). Focus ONLY on exterior, interior, safety, and infotainment systems. DO NOT include engine, performance, or wheel specifications. Your response MUST be in JSON format, adhering to the provided schema. Do not include any text before or after the JSON object.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: featureDetailsSchema,
            },
        });

        const jsonText = response.text.trim();
        const featureData: FeatureDetails = JSON.parse(jsonText);
        return featureData;
    } catch (error) {
        console.error("Error fetching feature details from Gemini API:", error);
        throw new Error("Failed to retrieve feature details. The model may not have information for this specific car or there was an API error.");
    }
};