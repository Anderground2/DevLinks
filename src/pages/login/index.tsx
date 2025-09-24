import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "../../components/input";

import { auth } from '../../services/firebaseConnection'
import { signInWithEmailAndPassword } from 'firebase/auth'
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (email === '' || password === '') {
      alert('Preencha todos os campos!');
      return;
    }

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        console.log('Usuário logado com sucesso!');
        navigate('/admin', { replace: true });
      })
      .catch((error) => {
        console.log('Erro ao tentar fazer login: ', error.message);
        
        console.log(error);
      });
  }
  return (
    <div className="flex w-full h-screen items-center justify-center flex-col">
      <Link to="/">
        <h1 className="mt-11 text-white mb-7 font-bold text-5xl">
          Dev
          <span className="bg-gradient-to-r from-yellow-500 to-orange-400 bg-clip-text text-transparent">
            Link
          </span>
        </h1>
      </Link>

      <form onSubmit={handleSubmit} className="w-full max-w-xl flex flex-col px-2">
        <Input
          type="email"
          placeholder="Digite seu Email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          type="password"
          placeholder="***********"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="h-9 bg-blue-600 rounded border-0 text-lg font-medium text-white hover:bg-blue-700 transition-colors cursor-pointer"
        >
          Acessar
        </button>
      </form>
    </div>
  );
}
