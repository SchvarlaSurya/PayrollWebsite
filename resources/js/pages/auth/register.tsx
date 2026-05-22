import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';
import { store } from '@/routes/register';
import AppLogo from '@/components/app-logo';

type Props = {
    passwordRules: string;
};

export default function Register({ passwordRules }: Props) {
    return (
        <>
            <Head title="Daftar" />

            <div className="flex flex-col items-center gap-8">
                {/* Logo */}
                <div className="flex flex-col items-center gap-3">
                    <AppLogo />
                </div>

                <div className="w-full space-y-6">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900">Buat Akun Baru</h1>
                        <p className="mt-1 text-sm text-gray-500">Daftar untuk mulai menggunakan sistem</p>
                    </div>

                    <Form
                        {...store.form()}
                        resetOnSuccess={['password', 'password_confirmation']}
                        disableWhileProcessing
                        className="flex flex-col gap-5"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                                            Nama Lengkap
                                        </Label>
                                        <Input
                                            id="name"
                                            type="text"
                                            name="name"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="name"
                                            placeholder="Masukkan nama lengkap"
                                            className="h-12 rounded-lg border-gray-300 bg-white px-4 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500"
                                        />
                                        <InputError message={errors.name} className="mt-1" />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                                            Email
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            tabIndex={2}
                                            autoComplete="email"
                                            placeholder="nama@contoh.com"
                                            className="h-12 rounded-lg border-gray-300 bg-white px-4 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500"
                                        />
                                        <InputError message={errors.email} className="mt-1" />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                                            Kata Sandi
                                        </Label>
                                        <Input
                                            id="password"
                                            type="password"
                                            name="password"
                                            required
                                            tabIndex={3}
                                            autoComplete="new-password"
                                            placeholder="Minimal 8 karakter"
                                            className="h-12 rounded-lg border-gray-300 bg-white px-4 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500"
                                        />
                                        <InputError message={errors.password} className="mt-1" />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="password_confirmation" className="text-sm font-medium text-gray-700">
                                            Konfirmasi Kata Sandi
                                        </Label>
                                        <Input
                                            id="password_confirmation"
                                            type="password"
                                            name="password_confirmation"
                                            required
                                            tabIndex={4}
                                            autoComplete="new-password"
                                            placeholder="Ulangi kata sandi"
                                            className="h-12 rounded-lg border-gray-300 bg-white px-4 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500"
                                        />
                                        <InputError message={errors.password_confirmation} className="mt-1" />
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="h-12 w-full rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-50"
                                    tabIndex={5}
                                    disabled={processing}
                                >
                                    {processing ? <Spinner className="mr-2 h-4 w-4" /> : null}
                                    Daftar Sekarang
                                </Button>

                                <div className="text-center text-sm text-gray-500">
                                    Sudah punya akun?{' '}
                                    <TextLink href={login()} className="text-indigo-600 hover:text-indigo-700 font-semibold">
                                        Masuk di sini
                                    </TextLink>
                                </div>
                            </>
                        )}
                    </Form>
                </div>
            </div>
        </>
    );
}

Register.layout = {
    title: 'Daftar di PayrollApp',
    description: 'Buat akun baru untuk mengakses sistem',
};