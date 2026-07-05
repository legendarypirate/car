'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import {
  Car,
  Menu,
  X,
  Search,
  User,
  LogIn,
  LogOut,
  Settings,
  Shield,
} from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function Navbar() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const [isOpen, setIsOpen] = useState(false)

  // Don't show navbar on admin pages
  if (pathname?.startsWith('/admin')) {
    return null
  }

  const navLinks = [
    { href: '/', label: 'Нүүр' },
    { href: '/cars', label: 'Машин харах' },
    { href: '/about', label: 'Бидний тухай' },
    { href: '/contact', label: 'Холбоо барих' },
  ]

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
              <Car className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">AUTOELITE</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  isActive(link.href)
                    ? 'text-blue-600'
                    : 'text-gray-700'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* Search Button */}
            <Button
              variant="ghost"
              size="sm"
              className="hidden sm:flex"
              asChild
            >
              <Link href="/cars">
                <Search className="h-5 w-5" />
              </Link>
            </Button>

            {/* User Menu */}
            {session ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <User className="h-5 w-5" />
                    <span className="hidden sm:inline">{session.user?.name || session.user?.email}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">{session.user?.name || 'Хэрэглэгч'}</p>
                    <p className="text-xs text-gray-500">{session.user?.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">
                      <User className="mr-2 h-4 w-4" />
                      Профайл
                    </Link>
                  </DropdownMenuItem>
                  {session.user?.role === 'ADMIN' && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/admin/dashboard">
                          <Shield className="mr-2 h-4 w-4" />
                          Админ самбар
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => signOut({ callbackUrl: '/' })}
                    className="text-red-600"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Гарах
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden sm:flex sm:items-center sm:gap-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/admin/login">
                    <LogIn className="mr-2 h-4 w-4" />
                    Нэвтрэх
                  </Link>
                </Button>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700" asChild>
                  <Link href="/admin/login">Эхлэх</Link>
                </Button>
              </div>
            )}

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-2 pb-4 border-b">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                      <Car className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xl font-bold">AUTOELITE</span>
                  </div>
                  
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-base font-medium transition-colors ${
                        isActive(link.href)
                          ? 'text-blue-600'
                          : 'text-gray-700'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}

                  <div className="pt-4 border-t space-y-2">
                    {session ? (
                      <>
                        <div className="px-2 py-1.5">
                          <p className="text-sm font-medium">{session.user?.name || 'Хэрэглэгч'}</p>
                          <p className="text-xs text-gray-500">{session.user?.email}</p>
                        </div>
                        <Link
                          href="/profile"
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-2 px-2 py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
                        >
                          <User className="h-4 w-4" />
                          Профайл
                        </Link>
                        {session.user?.role === 'ADMIN' && (
                          <Link
                            href="/admin/dashboard"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-2 px-2 py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
                          >
                            <Shield className="h-4 w-4" />
                            Админ самбар
                          </Link>
                        )}
                        <Button
                          variant="ghost"
                          className="w-full justify-start text-red-600"
                          onClick={() => {
                            setIsOpen(false)
                            signOut({ callbackUrl: '/' })
                          }}
                        >
                          <LogOut className="mr-2 h-4 w-4" />
                          Гарах
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button
                          variant="outline"
                          className="w-full"
                          asChild
                          onClick={() => setIsOpen(false)}
                        >
                          <Link href="/admin/login">
                            <LogIn className="mr-2 h-4 w-4" />
                            Нэвтрэх
                          </Link>
                        </Button>
                        <Button
                          className="w-full bg-blue-600 hover:bg-blue-700"
                          asChild
                          onClick={() => setIsOpen(false)}
                        >
                          <Link href="/admin/login">Эхлэх</Link>
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}

