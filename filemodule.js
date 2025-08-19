const fs = require("fs");
/*fs.readFile("file.txt","UTF-8",(err,data)=>{
  console.log(err,data);
})*/


const a =fs.readFileSync("file.txt")
console.log(a.toString());
console.log("finished reading file");


fs.writeFile("file.txt", "this is the data",()=>{
    console.log("written file");
})

fs.appendFile("file.txt", "\nAppended line.", (err) => {
  if (err) throw err;
  console.log("Line appended!");
});

fs.unlink("example.txt", (err) => {
  if (err) throw err;
  console.log("File deleted!");
});
