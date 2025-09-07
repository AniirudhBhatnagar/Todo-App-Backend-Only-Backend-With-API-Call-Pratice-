const Todo = require("../models/Todo");

exports.updateTodo = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description } = req.body;

    const todo = await Todo.findByIdAndUpdate(
      id,
      { title, description, UpdatedAt: Date.now() },
      { new: true }
    );

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found"
      });
    }

    res.status(200).json({
      success: true,
      data: todo,
      message: "Updated Successfully"
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      success: false,
      error: error.message,
      message: "Update Failed"
    });
  }
};
