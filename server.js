let express= require('express');
let app= express();
let server= prompt.listen(3000);

app.use(express.static('public'));
console.log('funciona');
let socket= require('socket.io');
let io=socket(server);

io.sockets.on('connection',newConnection);

function newConnection(socket){
    console.log("nueva conexion:" + socket.id);
    
}