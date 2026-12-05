import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';
const ai = new GoogleGenAI({apiKey: "AQ.Ab8RN6L-DFpKR6ug6c34Y9E1mdqXIzgrEutM72RK-myh-LgKxA"});
while(true){
  const question=readlineSync.question("Question : ");
  if(question=="exit"){
    console.log("ChatBot : Goodbye");
    break;
  }else{
    const interaction = await ai.interactions.create({
    model: "gemini-3.8-flash",
    system_instruction:`My name is Shivam}`,
    input: question,
    });
    console.log(interaction.output_text);
  }

}


