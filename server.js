import {createServer} from 'node:http';
import express from 'express';
import {Server} from 'socket.io';
 
import cors from 'cors';


const app=express();
app.use(cors());
const server=createServer(app);

const io=new Server(server,{
    cors:{
        origin:'* ',
      
    },
});

const ROOM='group';
io.on('connection',(socket)=>{
    console.log("a user connected ",socket.id);

    socket.on('joinRoom',async (userName)=>{
        
        console.log(`${userName} is joining the room `);
        await socket.join(ROOM);  
        
        //this notifies to all 
        // io.to(ROOM).emit('roomNotice',userName);

        //leave the curr joined user else all should be notified so broadcast 
        socket.to(ROOM).emit('roomNotice',userName);
    });


    socket.on('chatMessage',(msg)=>{
        socket.to(ROOM).emit('chatMessage',msg);
    })

    socket.on('typing',(userName)=>{
        socket.to(ROOM).emit('typing',userName);
    })

    socket.on('stopTyping',(userName)=>{
        socket.to(ROOM).emit('stopTyping',userName);
    })
})

app.get('/',(req,res)=>{
    res.send('<h1>hello world</h1>');
});



server.listen(3000,()=>{
    console.log("app is runing at http://localhost:3000");
});