import { create } from "domain";
import { IUserRepository, UserRepository } from "../repositories/user.repository";
import { User } from "../types/user.types";

let userRepository:IUserRepository=new UserRepository();

export class UserServices{
    getAllUsers=()=>{
        let response=userRepository
        .getAllUsers()
        .map((user)=>{
            return{...user,username:user.name.toUpperCase()}
        });
        return response;
    }
    createUser=(user:User)=>{
        const exist=userRepository.getOneUser(user.id);
        if (exist){
            throw new Error("User with this ID already exist")
        }
        return userRepository.createUser(user);
    }
    updateUser=(user:User)=>{
        const existingUser = userRepository.getOneUser(user.id);
        if (!existingUser) {
            throw new Error("User not found");
        }
        return userRepository.updateUser(user.id, user);
    }
    deleteUser=(user:User)=>{
        const existingUser = userRepository.getOneUser(user.id);
    if (!existingUser) {
        throw new Error("User not found");
    }
    return userRepository.deleteUser(user.id);
    }
}