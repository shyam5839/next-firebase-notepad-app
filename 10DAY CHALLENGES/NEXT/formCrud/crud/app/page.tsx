'use client';

import React, { useState, useEffect, useRef } from 'react';
import { db, getAuthClient } from '@/lib/firebase';
import Typography from '@mui/material/Typography';
import { collection, addDoc, onSnapshot, deleteDoc, doc, updateDoc, } from 'firebase/firestore';
import { TextField, Button, Stack, Box, ClickAwayListener, TableContainer, Table, TableHead, TableBody, TableRow, TableCell, Paper } from '@mui/material';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

export default function Home() {

    const [title, setTitle] = useState('');
    const [todos, setTodos] = useState<any[]>([]);
    const [editId, setEditId] = useState<string | null>(null);
    const [editText, setEditText] = useState('');
    const [showForm, setShowForm] = useState(false);
    const inputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        if (showForm) inputRef.current?.focus();
    }, [showForm]);

    const router = useRouter();

    const handleLogout = async () => {
        try {
            const auth = getAuthClient();
            await signOut(auth);
            router.push('/auth/login');
        } catch (err) {
            console.error('logout error', err);
        }
    }; 


    //READ
    useEffect(() => {
        const unsub = onSnapshot(collection(db, 'todos'),
            (snap) => {
                setTodos(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
            });
        return () => unsub();
    }, []);

    //CREATE
    const addTodo = async () => {
        if (!title.trim()) return;
        await addDoc(collection(db, 'todos'), { title, createdAt: Date.now() });
        setTitle('');
    }
    //UPDATE
    const saveEdit = async (id: string) => {
        await updateDoc(doc(db, 'todos', id), { title: editText });
        setEditId(null);
    };
    //DELETE
    const removeTodo = async (id: string) => {
        await deleteDoc(doc(db, 'todos', id));
    }

    return (
        <main>
            <Box sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                px: 2,
                backgroundImage: `linear-gradient(rgba(10,10,10,0.45), rgba(10,10,10,0.45)), url('https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=1600&q=80')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}>
                <Paper elevation={12} sx={{
                    width: '100%',
                    maxWidth: 1100,
                    minHeight: '70vh',
                    borderRadius: 3,
                    display: 'flex',
                    flexDirection: 'column',
                    bgcolor: 'rgba(255,255,255,0.06)',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.18)',
                    boxShadow: 6,
                    overflow: 'hidden',
                    backdropFilter: 'blur(8px) saturate(120%)',
                    WebkitBackdropFilter: 'blur(8px) saturate(120%)',
                }}>
                    <Box component="header" sx={{ borderBottom: '1px solid rgba(255,255,255,0.12)', p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Typography variant="h5" sx={{ color: '#fff' }}>CRUD</Typography>
                        <Button variant="outlined" size="small" onClick={handleLogout} sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.18)' }}>
                            Logout
                        </Button>
                    </Box>
                    <Box sx={{ color: 'rgba(255,255,255,0.95)', flex: 1, overflowY: 'auto', p: 3 }}>
                        <Box sx={{ mb: 2 }}>
                            {!showForm ? (
                                <Box
                                    sx={{
                                        border: '1px dashed',
                                        borderColor: 'grey.400',
                                        borderRadius: 1,
                                        p: 1,
                                        display: 'inline-block',
                                        cursor: 'pointer'
                                    }}
                                    onClick={() => setShowForm(true)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setShowForm(true); }}
                                    aria-label="Add task"
                                >
                                    <Typography color="text.warning">Click here to add a task</Typography>
                                </Box>
                            ) : (
                                <ClickAwayListener onClickAway={() => setShowForm(false)}>
                                    <Stack
                                        component="form"
                                        direction="row"
                                        spacing={2}
                                        alignItems="center"
                                        onSubmit={(e) => { e.preventDefault(); addTodo(); setShowForm(false); }}
                                    >
                                        <TextField
                                            inputRef={inputRef}
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                            label="Enter task"
                                            size="small"
                                            variant="outlined"
                                            sx={{ flex: 1 }}
                                        />
                                        <Button type="submit" variant="contained" disabled={!title.trim()}>
                                            Add
                                        </Button>
                                        <Button type="button" variant="text" onClick={() => setShowForm(false)}>
                                            Cancel
                                        </Button>
                                    </Stack>
                                </ClickAwayListener>
                            )}
                        </Box>

                        <TableContainer component={Paper} sx={{ maxHeight: '55vh', overflow: 'auto' }}>
                            <Table size="small" stickyHeader>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Task</TableCell>
                                        <TableCell align="right">Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {todos.map((todo) => (
                                        <TableRow key={todo.id}>
                                            <TableCell sx={{ maxWidth: '70%' }}>
                                                {editId === todo.id ? (
                                                    <TextField value={editText} onChange={(e) => setEditText(e.target.value)} size="small" fullWidth />
                                                ) : (
                                                    <Typography noWrap>{todo.title}</Typography>
                                                )}
                                            </TableCell>
                                            <TableCell align="right">
                                                {editId === todo.id ? (
                                                    <>
                                                        <Button size="small" variant="contained" onClick={() => saveEdit(todo.id)} sx={{ mr: 1 }}>Save</Button>
                                                        <Button size="small" variant="text" onClick={() => setEditId(null)}>Cancel</Button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Button size="small" variant="text" onClick={() => { setEditId(todo.id); setEditText(todo.title); }} sx={{ mr: 1 }}>Edit</Button>
                                                        <Button size="small" variant="outlined" color="error" onClick={() => removeTodo(todo.id)}>Delete</Button>
                                                    </>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Box>
                </Paper>
            </Box>
        </main>
    )
}
