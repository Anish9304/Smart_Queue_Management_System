import Token from "../models/token.model.js";


// Book Token
export const bookToken = async (req,res) => {
    try {
        const userId = req.user.id;

        // Get Last Token
        const lastToken = await Token.findOne().sort({tokenNumber:-1});
        const newTokenNumber = lastToken ? lastToken.tokenNumber + 1 : 1;

        //Create Token
        const token = await Token.create({
            user : userId,
            tokenNumber : newTokenNumber
        });
        res.status(201).json({
            msg:"Token booked successfully",
            tokenNumber: token.tokenNumber
        });
    } catch (error) {
        res.status(400).json({error:error.message});
    }    
}

//Get Queue Status
export const getQueueStatus = async (req,res) => {
    try {
        const tokens = await Token.find({status:"waiting"}).sort({tokenNumber : 1}).populate("user","name");
        res.json(tokens);
    } catch (error) {
        res.status(400).json({error:error.message})
    }
}

//My Token Position
export const myToken = async (req,res) => {
    try {
        const userId = req.user.id;

        const token = await Token.findOne({
            user: userId,
            status: "waiting"
        });

        if(!token){
            return res.status(404).json({msg:"No active token"});
        }

        const position = await Token.countDocuments({
            status:"waiting",
            tokenNumber:{ $lt: token.tokenNumber}
        });

        res.json({
            tokenNumber: token.tokenNumber,
            position: position + 1
        })
    } catch (error) {
        res.status(400).json({error:error.message});
    }
}