const Todo = require("../models/Todo");

exports.deleteTodo = async(req,res) =>{
    try{
        const id = req.params.id;
        const todo = await Todo.findByIdAndDelete(id);
        if(!todo){
            res.status(404)
            .json({
                success:false,
                message:"error occured"
            })
        }
        else{
            res.status(200)
            .json({
                success:true,
                message:`Entry with id ${id} is deleted successfully`
            })
        }
    }
    catch(error){
        console.log(error.message);
        res.status(500)
        .json({
            success:false,
            error:error.message,
            message:"internal Error Occured"
        })
    }
}