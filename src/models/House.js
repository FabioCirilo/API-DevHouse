import { Schema, model } from 'mongoose'

const HouseSchema = new Schema(
  {
    thumbnail: String,
    description: String,
    price: Number,
    location: String,
    status: Boolean,
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  {
    toJSON: {
      virtuals: true
    }
  }
)

HouseSchema.virtual('thumbnail_url').get(function () {
  return `http://localhost:3333/files/${this.thumbnail}`
})

export default model('House', HouseSchema) // Importamos o model do mongoose e passamos o nome do model e o schema que criamos. O nome do model é o nome da coleção no banco de dados, mas no plural. Ex: House -> houses
