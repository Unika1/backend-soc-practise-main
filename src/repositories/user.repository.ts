import { User } from "../types/user.types";

// In-memory storage - 
let users: any[] = [
  { id: "user1", username: 'john_doe', email: 'john@example.com', name: 'John Doe', age: 30 },
  { id: "user2", username: 'jane_smith', email: 'jane@example.com', name: 'Jane Smith', age: 25 },
];
export interface IUserRepository{
    getAllUsers():any[];
    getOneUser(id:String):any|undefined;
    createUser(user:User):User;
    updateUser(id:String,user:any):any;
    deleteUser(id:String):boolean;
}
export class UserRepository implements IUserRepository{
    getAllUsers(): any[] {
        return users;
    }
    getOneUser(id: String) {
        return users.find(user=> user.id===id);
    }
    createUser(user: User): User {
        users.push(user);
        return user;
    }
    updateUser(id: String, user: any) {
        const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return undefined;
    }

    users[index] = {
        ...users[index],   // keep old values
        ...user            // overwrite with new ones
    };

    return users[index];
    }
    deleteUser(id: String): boolean {
      const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return false;
    }
    users.splice(index, 1);
    return true;

    }

}
