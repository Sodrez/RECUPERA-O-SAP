// IMPORTANDO AS CONFIGURAÇÕES DO BANCO 
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // LOGIN    
    login :async (email, senha) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL 
        const sql = `SELECT * FROM usuarios
                     WHERE email = ? AND senha = ?`

        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [email, senha])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado[0] || null
    },

    // CRUD
    // CREATE
    criarUsuario: async (nome, email, senha, ) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = ` INSERT INTO usuarios (nome, email, senha )
                      VALUES (?, ?, ?)`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [nome, email, senha ])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.insertId
    },
    // READ
    listarUsuarios: async () => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM usuarios `

        // EXECUTA O SQL
        const [linhas] = await db.execute(sql)

        // RETORNA PRO CONTROLLER O RESULTADO
        return linhas
    },
    // UPDATE
    atualizarUsuario: async (id, nome, email, senha, ) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL 
        const sql = `UPDATE tb_usuarios
                     SET nome = ?, email = ?, senha = ?
                     WHERE id_usuario = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [nome, email, senha, id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },

    // DELETE
    deletarUsuario: async (id) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL 
        const sql = `DELETE FROM usuarios WHERE id_usuario = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },
    // EDITAR
    buscarPorId: async (id) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL 
        const sql = `SELECT * FROM usuarios WHERE id_usuario = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado[0]
    },
    
}