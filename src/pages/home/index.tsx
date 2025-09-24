import { useEffect, useState } from "react"
import { Social } from "../../components/social"

import { FaFacebook, FaInstagram, FaYoutube, FaGithub} from "react-icons/fa"
import {db} from "../../services/firebaseConnection"
import {
  getDocs,
  collection,
  orderBy,
  query,
  doc,
  getDoc
} from "firebase/firestore"

   interface LinkProps {
    id: string;
    name: string;
    url: string;
    bg: string;
    color: string;
  }

  interface SocialLinksProps {
    facebook: string;
    instagram: string;
    youtube: string;
    github: string;
  }

export default function Home() {
  const [links, setLinks] = useState<LinkProps[]>([])
  const [socialLinks, setSocialLinks] = useState<SocialLinksProps>()

  useEffect(() => {
    function loadLinks() {
      const linksRef = collection(db, "links")
      const queryRef = query(linksRef, orderBy("created", "asc"))
      getDocs(queryRef).then((snapshot) => {
        let lista: LinkProps[] = [];
        snapshot.forEach((doc) => {
          lista.push({
            id: doc.id,
            name: doc.data().name,
            url: doc.data().url,
            bg: doc.data().bg,
            color: doc.data().color,
          })
        })
        setLinks(lista)
      })
    }
    loadLinks()
  }, [])

  useEffect(() => {
  function loadSocialLinks() {
      const docRef = doc(db, "social", "link")
    getDoc(docRef).then((snapshot) => {
      if (snapshot.data() !== undefined) {
        setSocialLinks({
          facebook: snapshot.data()?.facebook,
          instagram: snapshot.data()?.instagram,
          youtube: snapshot.data()?.youtube,
          github: snapshot.data()?.github,
        })
      }
    })
  }
  if (socialLinks === undefined) {
    loadSocialLinks()
  }
  }, [])

  return (
    <div className="flex flex-col w-full py-4 items-center justify-center">
      <h1 className="md:text-4xl  text-3xl font-bold text-white mt-20">Andeson Duarte</h1>
      <span className="text-gray-50 mb-5 mt-3">Veja meus links 👇</span>

      <main className="flex flex-col w-11/12 max-w-xl text-center">
        {links.map((link) => (
         <section
          key={link.id}
          style={{ backgroundColor: link.bg, color: link.color }}
         className="bg-white mb-4 w-full py-2 rounded-lg select-none transition-transform hover:scale-105 cursor-pointer">
          <a href={link.url} target="_blank" rel="noreferrer">
            <p className="text-base md:text-lg" style={{ color: link.color }}>
              {link.name}
            </p>
          </a>
        </section>
        ))}

       { socialLinks && Object.keys(socialLinks).length > 0 && (
         <footer className="flex justify-center gap-3 my-4">
          <div className="transition-transform hover:scale-105 cursor-pointer">
          <Social url={socialLinks?.facebook} >
            <FaFacebook size={36} color="#FFF" />
          </Social >
          </div>

          <div className="transition-transform hover:scale-105 cursor-pointer">
          <Social url={socialLinks?.instagram} >
            <FaInstagram size={36} color="#FFF" />
          </Social >
          </div>

          <div className="transition-transform hover:scale-105 cursor-pointer">
          <Social url={socialLinks?.youtube} >
            <FaYoutube size={36} color="#FFF" />
          </Social >
          </div>
          <div className="transition-transform hover:scale-105 cursor-pointer">
          <Social url={socialLinks?.github} >
            <FaGithub size={36} color="#FFF" />
          </Social >
          </div>

        </footer>
       )}
      </main>
    </div>
  )
}