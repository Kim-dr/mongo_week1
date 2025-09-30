const { connectDB, mongoose } = require('./db');
const { User } = require('./Models/user');   // changed ../ to ./
const { Task } = require('./Models/task');   // same fix


async function main(){
    await connectDB();


    // //create user
    // const john = await User.create({name: "John Mas", email: "john@plp.com"});
    // console.log("Created: ", john);

    // //read user
    // const users = await User.find().select("name email");
    // console.log("All users: ", users);

    // //update user
    // await User.updateOne ({ email: "john@plp.com"}, {role: "admin"});
    // console.log("Updated John's role");

    // //delete user
    // await User.deleteOne({email: "john@plp.com"});
    // console.log("Bye John");

    // AGGREGATION
    const byStatus = await Task .aggregate([
        {$group: {_id: "$status", total: {$sum: 1}}} //grouping by status and counting total tasks in each status
    ]);
    console.log("Tasks by status: ", byStatus);

    await mongoose.disconnect();
}
main()