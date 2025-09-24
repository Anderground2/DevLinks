import { useState, useEffect } from "react";
import type { FormEvent } from "react";

import { Header } from "../../components/Header";
import { Input } from "../../components/input";

import { db } from "../../services/firebaseConnection";
import {
  setDoc,
  getDoc,
  doc,
} from "firebase/firestore";


export default function Networks() {
  const [facebook, setFacebook] = useState("");
  const [instagram, setInstagram] = useState("");
  const [youtube, setYoutube] = useState("");
  const [github, setGithub] = useState("");



  useEffect(() => {
    function loadLinks() {
      const docRef = doc(db, "social", "link");
      getDoc(docRef)
        .then((snapshot) => {
        if (snapshot.data() !== undefined) {
          setFacebook(snapshot.data()?.facebook);
          setInstagram(snapshot.data()?.instagram);
          setYoutube(snapshot.data()?.youtube);
          setGithub(snapshot.data()?.github);
        }
        
      })
    }

    loadLinks();
  }, []);


  function handleRegister(e: FormEvent) {
    e.preventDefault();
    setDoc(doc(db, "social", "link"), {
      facebook: facebook,
      instagram: instagram,
      youtube: youtube,
      github: github,
    })
    .then(() => {
      console.log("Redes sociais salvas com sucesso!");
      setFacebook("");
      setInstagram("");
      setYoutube("");
      setGithub("");
    })
    .catch((error) => {
      console.log("Erro ao salvar as redes sociais: ", error);
    });
  }
  return (
    <div className="flex items-center flex-col min-h-screen pb-7 px-2">
      <Header />

      <h1 className="text-2xl font-medium text-white mt-10 mb-4">
        Minhas Redes Sociais
      </h1>

      <form className="flex flex-col w-full max-w-xl" onSubmit={handleRegister}>
        <label className="text-white font-medium mt-2 mb-2">
          Link do Facebook
        </label>
        <Input
          type="url"
          placeholder="Digite a url do facebook..."
          value={facebook}
          onChange={(e) => setFacebook(e.target.value)}
        />
        <label className="text-white font-medium mt-2 mb-2">
          Link do Instagram
        </label>
        <Input
          type="url"
          placeholder="Digite a url do instagram..."
          value={instagram}
          onChange={(e) => setInstagram(e.target.value)}
        />
        <label className="text-white font-medium mt-2 mb-2">
          Link do Youtube
        </label>
        <Input
          type="url"
          placeholder="Digite a url do youtube..."
          value={youtube}
          onChange={(e) => setYoutube(e.target.value)}
        />
        <label className="text-white font-medium mt-2 mb-2">
          Link do Github
        </label>
        <Input
          type="url"
          placeholder="Digite a url do github..."
          value={github}
          onChange={(e) => setGithub(e.target.value)}
        />

      <button className="bg-blue-500 hover:bg-blue-600 px-3 py-2 rounded-md text-white font-medium mt-5 transition-colors duration-300 flex flex-col w-full max-w-xl cursor-pointer">
        Salvar Links
      </button>

      </form>

    </div>
  );
}
