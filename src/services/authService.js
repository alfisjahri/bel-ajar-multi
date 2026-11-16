import { pb } from '../pbClient';
import { Toast, Swal } from './utils';

export const handleLoginService = async ({ email, password }) => {
  let error = null;
  try {
    await pb.collection('users').authWithPassword(email, password);
  } catch (err) {
    error = err;
  }

  if (error) {
    const msg = error?.data?.message || error?.message || 'Email atau password salah';
    Toast.fire({ icon: 'error', title: `Gagal Login: ${msg}` });
  } else {
    Toast.fire({ icon: 'success', title: 'Berhasil Login!' });
  }
};

export const handleLogoutService = (setIsDemo) => {
  Swal.fire({
    title: 'Keluar Aplikasi?',
    text: 'Kamu akan keluar dari akun Bel Ajar.',
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#64748b',
    confirmButtonText: 'Ya, Keluar',
    cancelButtonText: 'Batal'
  }).then((res) => {
    if (res.isConfirmed) {
      pb.authStore.clear();
      localStorage.removeItem('teacher_name');
      localStorage.removeItem('teacher_nip');
      localStorage.removeItem('teacher_sig');
      localStorage.removeItem('guru_wali_group');
      setIsDemo(false);
      Toast.fire({ icon: 'success', title: 'Berhasil Keluar' }).then(() => {
        window.location.reload();
      });
    }
  });
};
