const express = require('express');
const app = express.Router();
const controller = require('../controllers/room.controller');

app.get('/', 
    // #swagger.tags = ['Rooms']
    // #swagger.description = 'ดึงรายการห้องทั้งหมด'
    controller.getRooms);

app.get('/q/capacity/:min/:max', 
    // #swagger.tags = ['Rooms']
    // #swagger.description = 'ดึงรายการห้องตามช่วงความจุ'
    controller.getRoomsByCapacityRange);
// /q/capacity/100
app.get('/q/capacity/:capacity', 
    // #swagger.tags = ['Rooms']
    // #swagger.description = 'ดึงรายการห้องตามความจุ'
    controller.getRoomsByCapacity);

app.get('/:id', 
    // #swagger.tags = ['Rooms']
    // #swagger.description = 'ดึงข้อมูลห้องตาม ID'
    controller.getRoomById);

app.post('/', 
    // #swagger.tags = ['Rooms']
    // #swagger.description = 'สร้างห้องใหม่'
    controller.createRoom);

app.put('/:id', 
    // #swagger.tags = ['Rooms']
    // #swagger.description = 'อัปเดตข้อมูลห้องตาม ID'
    controller.updateRoom);

app.delete('/:id', 
    // #swagger.tags = ['Rooms']
    // #swagger.description = 'ลบห้องตาม ID'
    controller.deleteRoom);

module.exports = app;