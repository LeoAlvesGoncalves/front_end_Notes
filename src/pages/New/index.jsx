import { api } from "../../services/api";

import { useState } from "react";
import { Container, Form } from "./styles";

import { Link, Navigate } from "react-router-dom";

import { Header } from '../../components/Header';
import { Input } from "../../components/Input";
import { Textarea } from "../../components/Textarea";
import { NoteItem } from "../../components/NoteItem";
import { Section } from "../../components/Section";
import { Button } from "../../components/Button";
import { NewNote } from "../Home/styles";

export function New(){
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    
    const [links, setLinks] = useState([]);
    const [newLink, setNewLink] = useState("");
    
    const [tags, setTags] = useState([]);
    const [newTag, setNewTag] = useState("");

    function handleAddLink(){
        setLinks(prevState => [...prevState, newLink]);
        setNewLink("");
    }

    function handleRemoveLink(deleted){
        setLinks(prevState => prevState.filter(link => link !== deleted));
    }

    function handleAddTag(){
        setTags(prevState => [...prevState, newTag]);
        setNewTag("");
    }

    function handleRemoveTag(deleted){
        setTags(prevState => prevState.filter(tag => tag !== deleted));
    }

    async function handleNewNotes() {
        if(!title){
            return alert("Digite o titulo da nota!");
        }
        if(newTag){
            return alert("Você deixou uma tag sem salvar");
        }
        if(newLink){
            return alert("Você deixou um lik sem salvar");
        }
        await api.post("/notes",{
            title,
            description,
            tags,
            links
        });

        alert("Nota criada com sucesso");
        N
        Navigate(-1);
    }

    return(
       <Container>
            <Header/>

            <main>
                <Form>
                    <header>
                        <h1>Criar nota</h1>
                        <Link to="/">Voltar</Link>
                    </header>

                    <Input 
                        placeholder="Titulo"
                        onChange={e => setTitle(e.target.value)}
                        />
                    
                    <Textarea 
                        placeholder="Observações"
                        onChange={e => setDescription(e.target.value)}
                    />
                    
                    <Section title="Links úteis">
                        {
                            links.map((link,index) => (
                                 <NoteItem 
                                    key={String(index)}
                                    value={link}
                                    onClick={() =>{handleRemoveLink(link)}}
                                /> 
                            ))
                        }{/*  onClick={() =>{handleRemoveLink(link)} fica assim diferente do onChance de baixo
                        pq ele ganha um parametro */}
                        <NoteItem 
                            isNew
                            value={newLink}
                            placeholder="New link"
                            onChange={e=>setNewLink(e.target.value)}
                            onClick={handleAddLink}
                        />
                    </Section>
                    
                    <Section title="Marcadores">
                        <div className="tags">
                            {
                                tags.map((tag, index )=> (
                                    <NoteItem 
                                    key={String(index)}
                                    value={tag}
                                    onClick={() => handleRemoveTag(tag)}
                                    />
                                ))
                            }
                            <NoteItem 
                            isNew
                            value={newTag}
                            placeholder="New tag"
                            onChange={e=>setNewTag(e.target.value)}
                            onClick={handleAddTag}/>
                        </div>
                    </Section>

                    <Button 
                        title="Salvar" 
                        onClick={handleNewNotes}
                    />

                </Form>
            </main>
       </Container> 
    )
}

