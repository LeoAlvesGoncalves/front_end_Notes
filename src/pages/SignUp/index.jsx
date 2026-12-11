import { Container, Form, Background } from "./styles";
import { useState } from "react";

import {FiLogIn, FiMail, FiLock, FiUser} from "react-icons/fi"

import { api } from "../../services/api";

import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import { Link, useNavigate } from "react-router-dom";

export function SignUp(){
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    function handleSignUp(){
        if (!name || !email || !password) {
           return alert('Preencha todos os campos!');
        }

        //poderia colocar um await na linha de baixo e um async na function, mas vamos fazer de outra forma
        api.post("/user", { name, email, password })
        .then(() => {
            alert("Usuario cadastrado com sucesso!");
            navigate("/user")
        })
        .catch( error => {
            if(error.response){
                alert(error.response.data.message);
            } else {
                alert("Não foi possivel cadastrar");
            }
        });
    }

    return(
        <Container>
            <Background />
            <Form>
                <h1>Rocket Notes</h1>
                <p>Aplicação para salvar e gerenciar seus links úteis.</p>

                <h2>Crie sua conta</h2>

                <Input 
                    placeholder="Nome"
                    type="text"
                    icon={FiUser}
                    onChange = {e => setName(e.target.value)}
                />

                <Input 
                    placeholder="E-mail"
                    type="text"
                    icon={FiMail}
                    onChange = {e => setEmail(e.target.value)}
                />

                <Input 
                    placeholder="Password"
                    type="password"
                    icon={FiLock}
                    onChange = {e => setPassword(e.target.value)}
                />

                <Button title="Cadastrar" onClick={handleSignUp}/>

                <Link to="/">Voltar para o login</Link>
            </Form>
        </Container>
    );
};