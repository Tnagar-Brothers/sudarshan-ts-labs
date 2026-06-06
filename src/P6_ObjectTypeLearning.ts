let mentorDetails: {
    name: string,
    exprience: number,
    courses: string[]
}

mentorDetails = {
    name: "Mathan",
    exprience: 17,
    courses: ["Selenium","RestAssure","Playwright"]
};

console.log("Type of : "+typeof mentorDetails);
console.log(mentorDetails);

function trainerDetails(data:{
     name: string,
    exprience: number,
    courses: string[]
},trainingMode?:string){
    console.log(`Trainer name is ${data.name} and overall IT experience is ${data.exprience}
        what are all courses he is condecting ${data.courses}`);
        if(trainingMode){
            console.log(`Trainning mode is ${trainingMode}`);
        }
}

trainerDetails(mentorDetails,"Online");