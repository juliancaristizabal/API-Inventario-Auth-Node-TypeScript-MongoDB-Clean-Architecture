
export interface User {
    id?: string;
    name: string;
    lastName: string;
    email: string;
    password: string;
    createdAt?: Date;
    updatedAt?: Date;
}


export class UserEntity {

    public id?: string; 
    public name: string;
    public lastName: string;
    public email: string;
    public password: string;
    public createdAt: Date;
    public updatedAt: Date;

    constructor(params: User) {
        const { id, name, lastName, email, password, createdAt = new Date(), updatedAt = new Date() } = params
        if(id) this.id = id;
        this.name = name;
        this.lastName = lastName;
        this.email = email;
        this.password = password;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}



