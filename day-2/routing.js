const server=require("http")
server.createServer((req,res)=> {
    if(req.url==="/"){
        res.write("yeh mera page hai")
    }
    else if(req.url==="/about")
    {
        res.write("yeh about page hai")
    }
    else if(req.url==="/contact"){
        res.write("yeh contact page hai")
    }
    else{
        res.write("404 ye page nahi mila")
    }
    res.end("")
}).listen(4001,()=>{console.log("server has started")
})