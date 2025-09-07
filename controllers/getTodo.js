
const Todo = require("../models/Todo");

 exports.getTodo = async(req,res) => {
    try{
       const todos = await Todo.find({});

       res.status(200)
       .json({
            success:true,
            data:todos,
            message:"Entire Todos is Fetched"
       })
    }
    catch(error){
            console.error(error);
            console.log(error);
            res.status(500)
            .json({
                success:failed,
                error:error.message,
                message:"Internal Error "
            });
    }
 }

 exports.getTodoById = async(req,res) => {
    try{
        const id = req.params.id;
        const fullTodo = await Todo.findById({_id: id});

        if(!fullTodo){
            res.status(404).json({
                success:false,
                message:"No data found"
            })
        }
        else{
            res.status(200).json({
                success:true,
                data:fullTodo,
                message:`the data of id ${id} is fetched successfully`
            })
        }
    }
    catch(error){
        console.error(error);
            console.log(error);
            res.status(500)
            .json({
                success:false,
                error:error.message,
                message:"Internal Error "
            });
    }
 }