"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import { defaultProfileImg } from "../constants"

import { Lock, LogOut } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { cn } from "../utils/functions/utils"
import { useUser } from "../hooks/useUser"
import Button from "./ui/Button"
import { signOut } from "../functions/signOut"

export default function Sidebar() {
	const [pageActive, setPageActive] = useState(0)
	const router = useRouter()
	const path = usePathname()

	const { theme } = useTheme()

	const { user, isFan } = useUser()

	const pages = [
		{
			id: 7,
			name: "Admin",
			icon: (
				<Lock
					// color={pageActive == 5 ? '#0000E3' : '#000'}
					strokeWidth={"1px"}
				/>
			),
			url: "/admin",
			isOnlyCreator: false,
			isOnlyAdmin: true,
		},
	]

	const checkIfIsProfil = () => {
		if (path === "/profil") {
			setPageActive(pages.length)
		}
	}

	useEffect(() => {
		checkIfIsProfil()
	}, [path])

	useEffect(() => {
		const page = pages.find((page) => page.url === path)
		if (page) {
			setPageActive(page.id)
		}
	}, [path])

	const handleSignOut = async () => {
		await signOut()
	}

	return (
		
			<div className="hidden h-full w-[86px] flex-col items-center gap-y-[10%] rounded-[10px] pb-[39px] pt-[10px] shadow-card lg:flex dark:bg-background">
				<div className="flex size-full flex-col items-center gap-y-[10%]">
					<button
						type="button"
						className="relative px-[10]"
						onClick={() => router.push('/admin')}
					>
						<Image
							src={user?.avatar_url ?? defaultProfileImg}
							alt="profile"
							width={64}
							height={62}
							className={cn(
								'h-[62px] max-w-[64px] rounded-[10px] border-2 border-transparent object-cover',
								{ 'border-primary': pageActive === pages.length }
							)}
						/>
					</button>
				<ul className="flex size-full flex-col gap-y-[8%]">
					{pages.map((page, index) =>
						isFan && page.isOnlyCreator ? null : (
							<li key={page.id} className={cn("flex h-[24px] w-full flex-col items-center gap-y-[5%] border-r-primary", { "border-x-[3px] border-l-transparent": path == page.url })}>
								<Link href={page.url ?? ""} className={cn("flex size-[40px] items-center justify-center rounded-[10px] text-dark transition-transform hover:scale-105", { "text-primary": pageActive === index })} onClick={() => setPageActive(page.id)}>
									{page.icon}
								</Link>
							</li>
						)
					)}
					<li className="flex h-[24px] w-full flex-col items-center gap-y-[5%] border-r-primary">
						<Button variant="link" className="text-dark">
							<LogOut className="size-[24px]" onClick={handleSignOut} strokeWidth={1} />
						</Button>
					</li>
				</ul>
			</div>
			
		</div>
	)
}
