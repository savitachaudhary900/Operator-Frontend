import express from "express";
import cors from "cors";
import mongoose from "mongoose";
const app = express();

app.use(cors());
app.use(express.json());


const UserSchema = new mongoose.Schema({
    tenant_id: Number,
    machine_id:Number,
    end_customer_name:String,
    shift_id:Number,
    batch_type:Number,
    old_batch_no:Number,
    target_production:Number,
    Operator_id:Number,
    batch_start_date:Number,
    batch_end_date:Number,
    create_at:Number,
    update_at:Number,
    edgeid:Number,
    sgift:Number,
    batch_start_time:Number
})
const UserModel = mongoose.model("users",UserSchema)


app.get('/getUsers', async(req,res) => {
  const data = await UserModel.find({})
   res.json({success: true, data: data})
})

mongoose.connect("mongodb://127.0.0.1:27017/Operator")
.then(() => {console.log("connected to DB")})
.catch((err) => {console.log(err)})


app.listen(5173,() => {
   console.log("app is running")
}
);