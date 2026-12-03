import { Schema, model } from 'mongoose'

const ReservaSchema = new Schema({
  data: String,
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  house: {
    type: Schema.Types.ObjectId,
    ref: 'House'
  }
})

export default model('Reserva', ReservaSchema) // Importamos o model do mongoose e passamos o nome do model e o schema que criamos. O nome do model é o nome da coleção no banco de dados, mas no plural. Ex: User -> users
