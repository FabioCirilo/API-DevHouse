import { Schema, model } from 'mongoose'

const UserSchema = new Schema({
  email: String
})

export default model('User', UserSchema) // Importamos o model do mongoose e passamos o nome do model e o schema que criamos. O nome do model é o nome da coleção no banco de dados, mas no plural. Ex: User -> users
