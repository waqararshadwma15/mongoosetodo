const mongoose = require('mongoose')
const uri = 'mongodb+srv://waqararshadwma15_db_user:HIfOqDbOOfzgiEQm@cluster0.3gfkwcw.mongodb.net/Test_Waqar'
async function connectDB(){
await mongoose.connect(uri)
}
module.exports={
    connectDB
}