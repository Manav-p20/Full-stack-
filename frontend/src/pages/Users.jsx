import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from '../components/Navbar'; import Sidebar from '../components/Sidebar';
import { fetchUsers, createUser, deleteUser } from '../features/users/Usersslice';
export default function Users() {
  const dispatch = useDispatch(); const { totalusers, loading, error } = useSelector(s => s.user);
  const [search, setSearch] = useState(''); const [form, setForm] = useState({ name: '', email: '', password: '' }); const [message, setMessage] = useState('');
  useEffect(() => { dispatch(fetchUsers()); }, [dispatch]);
  const submit = async e => { e.preventDefault(); setMessage(''); const result = await dispatch(createUser(form)); if (createUser.fulfilled.match(result)) { setForm({ name: '', email: '', password: '' }); setMessage('User created.'); } else setMessage(result.payload || 'Could not create user.'); };
  const remove = async id => { if (!window.confirm('Delete this user?')) return; const result = await dispatch(deleteUser(id)); setMessage(deleteUser.fulfilled.match(result) ? 'User deleted.' : result.payload); };
  const filtered = totalusers.filter(u => `${u.name} ${u.email || ''}`.toLowerCase().includes(search.toLowerCase()));
  return <div className="min-vh-100"><Navbar/><div className="d-flex"><Sidebar/><main className="container-fluid p-4">
    <h2 className="mb-4">Users</h2>{message && <div className="alert alert-info">{message}</div>}{error && <div className="alert alert-danger">{error}</div>}
    <form className="card p-3 mb-4" onSubmit={submit}><h5>Add User</h5><div className="row g-2"><div className="col-md-4"><input className="form-control" placeholder="Name" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></div><div className="col-md-4"><input className="form-control" type="email" placeholder="Email (optional)" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></div><div className="col-md-4"><input className="form-control" type="password" placeholder="Password (8+ chars, upper/lower/number)" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></div></div><button className="btn btn-primary mt-3 align-self-start">Create User</button></form>
    <input className="form-control mb-3" placeholder="Search users" value={search} onChange={e=>setSearch(e.target.value)}/>
    {loading ? <p>Loading users…</p> : <div className="table-responsive card p-3"><table className="table table-striped table-hover align-middle"><thead><tr><th>#</th><th>Name</th><th>Email</th><th>Created</th><th>Action</th></tr></thead><tbody>{filtered.map((u,i)=><tr key={u.id}><td>{i+1}</td><td>{u.name}</td><td>{u.email || '—'}</td><td>{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}</td><td><button className="btn btn-sm btn-outline-danger" onClick={()=>remove(u.id)}>Delete</button></td></tr>)}{!filtered.length && <tr><td colSpan="5" className="text-center">No users found</td></tr>}</tbody></table></div>}
  </main></div></div>;
}
