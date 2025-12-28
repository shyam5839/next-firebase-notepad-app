'use client'
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAuthClient } from '@/lib/firebase';
import { Box, Paper, Typography, TextField, Button } from '@mui/material';
import { signInWithEmailAndPassword } from 'firebase/auth';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const authClient = getAuthClient();

    const handleLogin = async (e: any) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await signInWithEmailAndPassword(authClient, email, password);
            router.push('/');
        } catch (err: any) {
            setError(err.message);
        }
        setLoading(false);
    }

    return (
        <Box
            component="section"
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                px: 2,
                backgroundImage: `linear-gradient(rgba(10,10,10,0.45), rgba(10,10,10,0.45)), url('https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=1600&q=80')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            <Paper
                elevation={12}
                sx={{
                    width: '100%',
                    maxWidth: 480,
                    p: 4,
                    borderRadius: 3,
                    bgcolor: 'rgba(255,255,255,0.08)',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.18)',
                    backdropFilter: 'blur(8px) saturate(120%)',
                    WebkitBackdropFilter: 'blur(8px) saturate(120%)',
                }}
            >
                <Typography variant="h5" component="h2" gutterBottom sx={{ color: '#fff' }}>
                    SignUp
                </Typography>

                <Box component="form" noValidate autoComplete="off" sx={{ mt: 1 }}>
                    <TextField
                        fullWidth
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        margin="normal"
                        variant="outlined"
                        InputProps={{}}
                        sx={{
                            '& .MuiInputBase-input': { color: '#fff' },
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': { borderColor: 'rgba(255,255,255,0.22)' },
                                '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.4)' },
                            },
                            '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.8)' },
                        }}
                    />

                    <TextField
                        fullWidth
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        margin="normal"
                        variant="outlined"
                        sx={{
                            '& .MuiInputBase-input': { color: '#fff' },
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': { borderColor: 'rgba(255,255,255,0.22)' },
                                '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.4)' },
                            },
                            '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.8)' },
                        }}
                    />

                    {error && (
                        <Typography variant="body2" sx={{ color: 'error.main', mt: 1 }}>
                            {error}
                        </Typography>
                    )}

                    <Button
                        fullWidth
                        variant="contained"
                        onClick={handleLogin}
                        disabled={loading}
                        sx={{ mt: 3, py: 1.2, backgroundColor: 'rgba(255,255,255,0.12)' }}
                    >
                        {loading ? 'Loading...' : 'Login'}
                    </Button>
                    <Typography variant="body2" sx={{ mt: 2, color: 'rgba(255,255,255,0.8)' }}>
                        Don't have an account?
                        <a href='/auth/register' style={{ color: '#fff', textDecoration: 'underline' }}>Register</a>
                    </Typography>
                </Box>
            </Paper >
        </Box >
    )

}