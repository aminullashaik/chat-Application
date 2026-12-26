import dotenv from "dotenv";
dotenv.config();
import { AppDataSource } from "./dataSource";
import { Users } from "./entities/User";
import bcrypt from "bcryptjs";

AppDataSource.initialize().then(async () => {
    console.log("Database Connected");

    const email = process.env.ADMIN_EMAIL as string;
    const password = process.env.ADMIN_PASSWORD as string;
    const userRepository = AppDataSource.getRepository(Users);

    const existingUser = await userRepository.findOneBy({ email: email });
    if (existingUser) {
        console.log("Admin already exists");
        process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = new Users();
    admin.email = email;
    admin.password = hashedPassword;
    admin.name = "Aminulla";
    admin.mobile = "7981775691";
    admin.role = "admin";

    await userRepository.save(admin);

    console.log("Admin created successfully");
    console.log(`email: ${email}`);
    console.log(`password: ${password}`);

    process.exit(0);

}).catch(error => {
    console.error("Error inserting data", error);
    process.exit(1);
});