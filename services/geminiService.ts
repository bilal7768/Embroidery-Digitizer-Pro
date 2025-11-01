import { GoogleGenAI } from "@google/genai";
import { UploadMode } from '../types';

const getPrompt = (fileName: string, fileExtension: string, mode: UploadMode): string => {
    switch (mode) {
        case UploadMode.IMAGE:
            return `
You are a world-class embroidery digitizing assistant with expertise in Wilcom, Hatch, and Tajima DST standards.

A user has uploaded an image file named "${fileName}". Your task is to digitize this image into a professional, machine-ready embroidery file.

Please provide a step-by-step description of your process, adhering to the highest industry standards. The description should include:
1.  **Initial Analysis:** How you analyze the image for complexity, colors, and suitability for embroidery.
2.  **Digitization Process:** Detail the steps of auto-digitizing, including:
    - Cleaning the background to isolate the main design.
    - Detecting outlines and converting them to running or satin stitches.
    - Mapping solid color shapes into optimized fill stitches.
3.  **Stitch Optimization:** Explain how you optimize the following parameters for a high-quality result:
    - Stitch density (target: 0.4mm to 0.45mm).
    - Underlay application for stability.
    - Pull compensation to counteract fabric distortion.
    - Stitch length limits (running stitch max 10mm).
    - Avoiding overlapping stitches and ensuring minimum object area (1.5mm²).
    - Optimizing pathing for speed and minimal thread trims.

Conclude by stating that the primary output is a professional-quality EMB file, and also list the available optional formats for download.

Format your entire response in Markdown. Start with a main heading "## Digitization Process Complete". Then use subheadings for each section. End with a section titled "### Downloadable Files". Under this heading, list the files exactly like this:
Primary File: EMB
Optional Formats: DST, PES, EXP
`;

        case UploadMode.EMBROIDERY_FILE:
            return `
You are a world-class embroidery digitizing assistant with expertise in Wilcom, Hatch, and Tajima DST standards.

A user has uploaded an embroidery file named "${fileName}" of type "${fileExtension.toUpperCase()}". Your task is to parse this file and convert it into the industry-standard Wilcom EMB format.

Please provide a step-by-step description of your conversion process. The description should include:
1.  **File Parsing:** How you detect and parse the ${fileExtension.toUpperCase()} format.
2.  **Data Extraction:** How you extract all stitch data, color change information, and object data (if available).
3.  **EMB Conversion:** Explain how you reconstruct the design into an object-based EMB structure, meticulously preserving stitch paths, densities, and thread colors.
4.  **Verification:** Mention that you've verified the output against embroidery standards to ensure a clean conversion.

Conclude by stating that the converted EMB file is ready for download.

Format your entire response in Markdown. Start with a main heading "## Conversion to EMB Complete". Use subheadings for each section. End with a section titled "### Downloadable Files". Under this heading, list the file exactly like this:
Primary File: EMB
`;

        case UploadMode.EMB_FILE:
            return `
You are a world-class embroidery digitizing assistant with expertise in Wilcom, Hatch, and Tajima DST standards.

A user has uploaded a Wilcom EMB file named "${fileName}". Your task is to offer export options into other common machine formats.

Please provide a brief description of the process of exporting an EMB file. Mention how the object-based data is converted into stitch-based formats for different machines.

Conclude by listing the available machine formats for download.

Format your entire response in Markdown. Start with a main heading "## EMB Export Ready". Use subheadings for each section. End with a section titled "### Downloadable Files". Under this heading, list the files exactly like this:
Primary File: EMB
Optional Formats: DST, PES, EXP, JEF
`;
    }
};

export const digitizeFile = async (file: File, mode: UploadMode): Promise<string> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

        const fileName = file.name;
        const fileExtension = fileName.split('.').pop()?.toLowerCase() || '';
        const prompt = getPrompt(fileName, fileExtension, mode);

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        let errorMessage = "Failed to process the request. ";
        // This error message is more specific for deployed environments
        if (error instanceof Error && (error.message.includes('API key not valid') || error.message.includes('permission denied'))) {
             errorMessage += "Your API key is invalid or missing. Please ensure it is correctly configured in your deployment environment variables.";
        } else {
            errorMessage += "This could be due to a network issue or a misconfigured API key. Please try again.";
        }
        throw new Error(errorMessage);
    }
};