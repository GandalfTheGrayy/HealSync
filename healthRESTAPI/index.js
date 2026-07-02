const express = require('express');
const app = express();
const port = 3000;
const dbConnect = require("./Database/MongoConnect");
const cors = require('cors');
const User = require("./Database/Models/UserModel");
const Doctor = require("./Database/Models/DoctorModel");
const bcrypt = require("bcrypt");
const path = require('path');
const fs = require('fs');

// Veritabanı dizinini oluştur
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
}

// MiddleWares
app.use(cors({
  origin: '*'
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Veritabanı bağlantısı
(async () => {
  try {
    await dbConnect();
  } catch (error) {
    console.error('Veritabanı başlatma hatası:', error);
  }
})();

app.post("/saveuser", async(req,res) =>{
    try{
      const user = await User.create({
        usertype: 1,
        name: req.body.name,
        surname: req.body.surname,
        email: req.body.email,
        sex: req.body.sex,
        age: req.body.age,
        weight: req.body.weight,
        height: req.body.height,
        password: req.body.password
      });
      res.json({message:"üyelik oluşturuldu"});
      console.log("kullanıcı oluştu");
    }
    catch(err){
      console.log(err);
      res.status(201).json({message:"üyelik oluşturulamadı"});
    }
})

app.post("/savedoctor", async(req, res) =>{
  try{
    const doctor = await Doctor.create({
      usertype: 2,
      name: req.body.name,
      surname: req.body.surname,
      email: req.body.email,
      password: req.body.password
    });
    res.json({message: "üyelik başarılı"});
    console.log("kullanıcı oluştu");
  }
  catch(err){
    console.log(err);
    res.json({message: "üyelik oluşturulamadı"});
  }
})

app.post("/usersignin", async(req,res) =>{
  try{
    const user = await User.findOne({where: {email: req.body.email}});
    if(!user){
      return res.status(400).json({message:"hata"});
    }
    
    const isMatch = await user.comparePassword(req.body.password);
    if(!isMatch){
      return res.status(400).json({message: "hata"});
    }
    
    res.json({ 
      message: 'Giriş başarılı',
      userid: user.id, 
      name: user.name, 
      surname: user.surname, 
      email: user.email 
    });
    console.log("Giriş Başarılı");
  }
  catch(error){
    console.log(error);
    res.json({message: "hata"});
  }
})

app.post("/doctorsignin", async(req,res) =>{
  try{
    const user = await Doctor.findOne({where: {email: req.body.email}});
    if(!user){
      return res.status(400).json({message:"hata"});
    }
    
    const isMatch = await user.comparePassword(req.body.password);
    if(!isMatch){
      return res.status(400).json({message: "hata"});
    }
    
    res.json({ message: 'Giriş başarılı' });
    console.log("Giriş Başarılı");
  }
  catch(error){
    console.log(error);
    res.json({message: "hata"});
  }
})

app.get("/doctors", async(req,res) =>{
  try{
    const doctors = await Doctor.findAll({
      attributes: ['id', 'name', 'surname']
    });
    res.json(doctors);
    console.log("veriler gitti");
  }
  catch(error){
    console.log(error);
  }
})

app.get("/user/:id", async(req,res) =>{
    const userId = req.params.id;
    try{
      const user = await User.findByPk(userId);
      if (!user) {
        return res.status(404).json({ message: 'Kullanıcı bulunamadı' });
      }
      res.json(user);
    }
    catch(error){
      console.log(error);
    }
})

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});