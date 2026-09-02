import type UsuarioDTO from "../dto/UsuarioDTO.js";
import { DatabaseModel } from "./DatabaseModel.js";

const database = new DatabaseModel().pool;

class Usuario {
    private id_usuario: number = 0;
    private nome: string;
    private email: string;
    private senha: string;
    private role: string;

    constructor(
        _nome: string,
        _email: string,
        _senha: string,
        _role: string = "user"
    ) {
        this.nome = _nome;
        this.email = _email;
        this.senha = _senha;
        this.role = _role;
    }

    public getIdUsuario(): number { return this.id_usuario; }
    public setIdUsuario(id_usuario: number): void { this.id_usuario = id_usuario; }

    public getNome(): string { return this.nome; }
    public setNome(nome: string): void { this.nome = nome; }

    public getEmail(): string { return this.email; }
    public setEmail(email: string): void { this.email = email; }

    public getSenha(): string { return this.senha; }
    public setSenha(senha: string): void { this.senha = senha; }

    public getRole(): string { return this.role; }
    public setRole(role: string): void { this.role = role; }

    private static toDTO(row: any): UsuarioDTO {
        return {
            id_usuario: row.id_usuario,
            nome: row.nome,
            email: row.email,
            role: row.role
        };
    }

    /**
     * Valida email e senha de um usuário no banco de dados.
     * Retorna o usuário encontrado ou null caso credenciais inválidas.
     */
    static async validarUsuario(email: string, senha: string): Promise<UsuarioDTO | null> {
        try {
            const query = `SELECT id_usuario, nome, email, role FROM usuario WHERE email = $1 AND senha = $2;`;
            const respostaBD = await database.query(query, [email, senha]);

            if (respostaBD.rowCount && respostaBD.rowCount > 0) {
                return Usuario.toDTO(respostaBD.rows[0]);
            }
            return null;
        } catch (error) {
            console.error(`[UsuarioModel] Erro ao validar usuário:`, error);
            throw error;
        }
    }

    /**
     * Busca todos os usuários cadastrados.
     */
    static async listarUsuarios(): Promise<UsuarioDTO[]> {
        try {
            const query = `SELECT id_usuario, nome, email, role FROM usuario;`;
            const respostaBD = await database.query(query);
            return respostaBD.rows.map(Usuario.toDTO);
        } catch (error) {
            console.error(`[UsuarioModel] Erro ao listar usuários:`, error);
            throw error;
        }
    }

    /**
     * Busca um usuário pelo ID.
     */
    static async listarUsuario(id_usuario: number): Promise<UsuarioDTO | null> {
        try {
            const query = `SELECT id_usuario, nome, email, role FROM usuario WHERE id_usuario = $1;`;
            const respostaBD = await database.query(query, [id_usuario]);
            if (respostaBD.rowCount && respostaBD.rowCount > 0) {
                return Usuario.toDTO(respostaBD.rows[0]);
            }
            return null;
        } catch (error) {
            console.error(`[UsuarioModel] Erro ao buscar usuário por ID:`, error);
            throw error;
        }
    }
}

export default Usuario;
