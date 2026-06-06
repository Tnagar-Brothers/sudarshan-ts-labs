import { companyName } from "./P15_ExportLearnning.js";
import { carrierDetails as details } from "./P15_ExportLearnning.js";
import { LoadProfile,namedClass } from "./P15_ExportLearnning.js";
import Character from "./P15_ExportLearnning.js";

console.log("My Current Company is : "+companyName);
details("Verizon");

const myProfile = new LoadProfile("Mathan","Site Manager");
myProfile.displayProfile();

const myNamedClass = new namedClass();
myNamedClass.display();

const myChar = new Character();
myChar.myCharacterDefinition();