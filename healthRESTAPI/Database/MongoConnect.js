const { Sequelize } = require('sequelize');
const path = require('path');

// SQLite veritabanı dosya yolu
const dbPath = path.join(__dirname, '../data/health.sqlite');

// Sequelize bağlantısı oluştur
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: dbPath,
    logging: false
});

// Bağlantı fonksiyonu
const connect = async () => {
    try {
        await sequelize.authenticate();
        console.log('SQLite veritabanı bağlantısı başarılı');
        
        // Veritabanı şemalarını oluştur
        await sequelize.sync();
        console.log('Veritabanı tabloları oluşturuldu');
    } catch (error) {
        console.error('Veritabanı bağlantı hatası:', error);
    }
};

module.exports = connect;
module.exports.sequelize = sequelize;
module.exports.Sequelize = Sequelize;
