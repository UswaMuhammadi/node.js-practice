const EventHappened= require('events');
class MyEmitter extends EventHappened{}
const myEmitter= new MyEmitter();

myEmitter.on('Waterfull',()=>{
console.log("Turn off the motor");
setTimeout(()=>{
console.log('Turn off the motor, Its a gentle reminder');
}
,8000);
})

myEmitter.emit('Waterfull');