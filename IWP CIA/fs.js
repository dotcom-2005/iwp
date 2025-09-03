const events = require("events");
const fs = require("fs");

const eventsEmitter = new events.EventEmitter();

eventsEmitter.on('read',readFileContent);
eventsEmitter.on('display',displayFileContent);
eventsEmitter.on('finished',finished);

eventsEmitter.emit('read','sample.txt');

function readFileContent(fileName){
    console.log("Reading"+ filename+"file started");
    fs.readfile(fileName,'utf-8',(err,data)=> {
        if(err){
            console.error("Error reading file",err);
            return;
    
        }
        else{
            eventsEmitter.emit('display',data);
        }
    });
}

function displayFileContent(data){
    console.log("File Data");
    console.log(data);
    events.Emitter.emit('finished');

}
function finished(){
    console.log("Reading and Printing File Content job is done successfully.");
}