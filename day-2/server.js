const server =require("http")
server.createServer((req,res)=>{
res.write("<h1> yeh mera server hai</h1>")
res.end("")
}).listen(4000,()=>{console.log("server has started")
})