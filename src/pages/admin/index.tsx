import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { Header } from "../../components/Header";
import { Input } from "../../components/input";

import { db } from "../../services/firebaseConnection";
import { 
  addDoc, 
  collection,
  onSnapshot,
  query,
  orderBy,
  doc,
  deleteDoc,
  updateDoc,


} from "firebase/firestore";

import { FiTrash, FiEdit } from "react-icons/fi";

  interface LinkProps {
    id: string;
    name: string;
    url: string;
    bg: string;
    color: string;
  }

export default function Admin() {
  const [nameInput, setNameInput] = useState("");
  const [urlInput, setUrlInput] = useState("");
  const [backgroundColorInput, setBackgroundColorInput] = useState("#f1f1f1");
  const [textColorInput, setTextColorInput] = useState("#121212");

  const [links, setLinks] = useState<LinkProps[]>([]);

  useEffect(() => {
    const linksRef = collection(db, "links");
    const queryRef = query(linksRef, orderBy("created", "asc"));

    const unsub = onSnapshot(queryRef, (snapshot) => {
      let lista: LinkProps[] = [];
      snapshot.forEach((doc) => {
        if (doc.data() !== null && doc.data() !== undefined) {
          lista.push({
            id: doc.id,
            name: doc.data().name,
            url: doc.data().url,
            bg: doc.data().bg,
            color: doc.data().color,
          });
        }
      });

      setLinks(lista);
    });

    return () => {
      unsub();
    };
  }, []);

  function handleRegister(e: FormEvent) {
    e.preventDefault();
    
    if (nameInput === "" || urlInput === "") {
      alert("Preencha todos os campos!");
      return;
    }

    try {
      addDoc(collection(db, "links"), {
        name: nameInput,
        url: urlInput,
        bg: backgroundColorInput,
        color: textColorInput,
        created: new Date(),
      })
      .then(() => {
        console.log("Cadastrado com sucesso!"); 
      })
      .catch((error) => {
        console.log("Erro ao cadastrar link: ", error);
      });

      setNameInput("");
      setUrlInput("");
      setBackgroundColorInput("#f1f1f1");
      setTextColorInput("#121212");
    } catch (error) {
      console.log("Erro ao cadastrar link: ", error);
    }
  }

  return (
    <div className="flex items-center flex-col min-h-screen pb-7 px-2">
      <Header />

      <form className="flex flex-col mt-8 mb-3 w-full max-w-xl" onSubmit={handleRegister}>
        <label className="text-white font-medium mt-2 mb-2">Nome do Link</label>
        <Input
          placeholder="Digite o nome do link..."
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
        />
        <label className="text-white font-medium mt-2 mb-2">Url do Link</label>
        <Input
          placeholder="Url do link..."
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
        />

        <section className="flex my-4 gap-5">
          <div className="flex gap-2">
            <label className="text-white font-medium mt-2 mb-2">
              Fundo do Link
            </label>
            <input
              type="color"
              value={backgroundColorInput}
              onChange={(e) => setBackgroundColorInput(e.target.value)}
              className="w-15 h-12 border rounded-lg gap-2 px-2"
            />
          </div>

          <div className="flex gap-2">
            <label className="text-white font-medium mt-2 mb-2">
              Cor do Texto
            </label>
            <input
              type="color"
              value={textColorInput}
              onChange={(e) => setTextColorInput(e.target.value)}
              className="w-15 h-12 rounded-lg gap-2 px-2"
            />
          </div>
        </section>

        {nameInput !== "" && (
          <div className="flex items-center justify-start flex-col mb-7 p-1 border-gray-100/25 border rounded-md">
            <label className="text-white font-medium mt-2 mb-2">
              Veja como está ficando:
            </label>
            <article
              className="w-11/12 max-w-lg flex flex-col items-center justify-between bg-zinc-900 rounded px-1 py-3"
              style={{
                marginBottom: 8,
                marginTop: 8,
                backgroundColor: backgroundColorInput,
              }}
            >
              <p className="font-medium" style={{ color: textColorInput }}>
                {nameInput}
              </p>
            </article>
          </div>
        )}

        <button
          type="submit"
          className="mb-7 bg-blue-600 h-9 rounded-md text-white font-medium gap-4 flex justify-center items-center cursor-pointer"
        >
          Cadastrar links
        </button>
      </form>

      <h2 className="font-bold text-white text-2xl mb-4">
        Meus links
      </h2>
      {links.length === 0 ? (
        <p className="text-white font-medium">Nenhum link cadastrado.</p>
      ) : (
        links.map((link) => (
          <article
            key={link.id}
            className="flex items-center justify-between rounded px-2 py-3 w-full max-w-xl mb-2 select-none"
            style={{ backgroundColor: link.bg, color: link.color }}
          >
            <p>{link.name}</p>
            <div>
              <button
                className="border border-dashed p-1 rounded bg-black hover:bg-red-600/70 cursor-pointer"
                onClick={async () => {
                  const confirm = window.confirm("Tem certeza que deseja deletar este link?");
                  if (confirm) {
                    try {
                      const docRef = doc(db, "links", link.id);
                      await deleteDoc(docRef);
                    } catch (error) {
                      console.log("Erro ao deletar link: ", error);
                    }
                  }
                }}
              >
                <FiTrash size={18} color="#ffffff" />    
              </button>
              <button
                className="border border-dashed p-1 rounded bg-black hover:bg-blue-600/70 cursor-pointer ml-2"
                onClick={async () => {
                  const newName = window.prompt("Digite o novo nome do link:", link.name, );
                  if (typeof newName === "string" && newName.trim() !== "") {
                    try {
                      const docRef = doc(db, "links", link.id);
                      await updateDoc(docRef, { name: newName.trim() });
                      console.log("Link atualizado com sucesso!");
                    } catch (error) {
                      console.log("Erro ao atualizar link: ", error);
                    }
                  }
                }}
              >
                <FiEdit size={18} color="#ffffff" />
              </button>
            </div>
          </article>
        ))
      )}
    </div>
  );
}
