// Metodos do controller: index, show, store, update, destroy

import User from '../models/User'
import * as Yup from 'yup'

/*
index: lista todos os usuários / sessões
show: lista um usuário específico / sessão específica
store: cria um novo usuário / inicia uma sessão
update: atualiza um usuário específico / sessão específica
destroy: deleta um usuário específico / sessão específica
*/

class SessionController {
  async store(req, res) {
    const schema = Yup.object().shape({
      email: Yup.string().email().required()
    })

    const { email } = req.body

    if (!(await schema.isValid(req.body))) {
      return res.status(400).json({ error: 'Falha na validação' })
    }

    // Verifica se o usuário já existe no banco de dados, caso não exista, cria um novo usuário
    let user = await User.findOne({ email })

    if (!user) {
      user = await User.create({ email })
    }

    //let user = await User.create({ email })

    return res.json(user)
  }
}

export default new SessionController()
