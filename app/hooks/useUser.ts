import { create } from "zustand"
import type { Tables } from "../types/supabase"
import type { User } from "@supabase/supabase-js"
import { redirect } from "next/navigation"
import { getUserIsAdmin, getUserProfileId } from "../functions/getUserProfileId"

import { toast } from "sonner"
import { v4 as uuid } from "uuid"
import { createSupabaseFrontendClient } from "../lib/supabase/client"

type UserState = {
	user: Tables<"profile"> | null
	loading: boolean
	error: string | null
	isFan: boolean
	isAdmin: boolean
	isCreator: boolean
	isFirstConnexion: boolean
	followers: { username: string; id: string; avatar_url: string | null }[]
	followersNumber: number | null
	subscriptions: {
		username: string
		id: string
		avatar_url: string | null
		subscription_end_date: string | null
		status: string | null
		subscription_id: string | null
		cancel_at_period_end: boolean | null
	}[]
	blockedSubscriptions: {
		username: string
		id: string
		avatar_url: string | null
	}[]
	getUser: (user: { user: User }) => void
	updateAvatar: (selectedImage: File) => Promise<void>
	updateBanner: (selectedImage: File) => Promise<void>
	checkIfAdmin: () => Promise<void>

	setIsFan: (isFan: boolean) => void
	resetUser: () => void
	setFollowers: (followers: { username: string; id: string; avatar_url: string | null }[]) => void
	setSubscriptions: (
		subscriptions: {
			username: string
			id: string
			avatar_url: string | null
			subscription_end_date: string | null
			status: string | null
			subscription_id: string | null
			cancel_at_period_end: boolean | null
		}[]
	) => void
}

const supabase = createSupabaseFrontendClient()

export const useUser = create<UserState>((set) => ({
	user: null,
	loading: false,
	error: null,
	isFan: true,
	isAdmin: false,
	isCreator: false,
	isFirstConnexion: false,
	followers: [],
	subscriptions: [],
	blockedSubscriptions: [],
	followersNumber: null,

	resetUser: () => {
		set({
			user: null,
			loading: false,
			error: null,
			isFan: true,
			isAdmin: false,
			isCreator: false,
			isFirstConnexion: false,
			followers: [],
			subscriptions: [],
			blockedSubscriptions: [],
			followersNumber: null,
		})
	},

	getUser: async ({ user }) => {
		const { id } = user
		const { data } = await getUserProfileId({ userId: id })

		if (!data) redirect("/login")

		set({
			user: data,
			isFan: data.role === "fan",
			isFirstConnexion: data.is_first_connexion,
			isCreator: data.role === "creator",
		})
	},

	checkIfAdmin: async () => {
		const { data } = await getUserIsAdmin()
		if (!data) {
			set({ isAdmin: false })
		}
		if (data) {
			set({ isAdmin: true })
		}
	},

	updateAvatar: async (selectedImage) => {
		set({ loading: true, error: null })

		try {
			const { user: user_auth } = (await supabase.auth.getUser()).data

			if (!selectedImage || !user_auth) return

			const randomId = uuid()
			const folder = user_auth.id
			const file_name = `${folder}/${randomId}`

			const { data: file, error } = await supabase.storage.from("avatars").upload(file_name, selectedImage, {
				cacheControl: "3600",
				upsert: false,
			})

			if (error) {
				set({ error: error.message, loading: false })
				return
			}

			const avatar_url = `${supabase.storage.from("avatars").getPublicUrl(file.path).data.publicUrl}`

			const { error: errorUpdate } = await supabase.from("profile").update({ avatar_url }).eq("id", user_auth.id)

			if (errorUpdate) {
				set({ error: errorUpdate.message, loading: false })
				return
			}

			// get previous value of user in the store
			const userStore = useUser.getState().user
			if (!userStore) return
			set({ user: { ...userStore, avatar_url: avatar_url }, loading: false })

			toast.success("Avatar mis à jour avec succès")
		} catch (error) {
			set({
				error: "Erreur lors de la mise à jour de l'avatar",
				loading: false,
			})
		}
	},

	updateBanner: async (selectedImage) => {
		set({ loading: true, error: null })

		try {
			const { user: user_auth } = (await supabase.auth.getUser()).data

			if (!selectedImage || !user_auth) return

			const randomId = uuid()
			const folder = user_auth.id
			const file_name = `${folder}/${randomId}`

			const { data: file, error } = await supabase.storage.from("banner").upload(file_name, selectedImage, {
				cacheControl: "3600",
				upsert: false,
			})

			if (error) {
				set({ error: error.message, loading: false })
				return
			}

			const banner_url = `${supabase.storage.from("banner").getPublicUrl(file.path).data.publicUrl}`

			const { error: errorUpdate } = await supabase.from("profile").update({ banner_url }).eq("id", user_auth.id)

			if (errorUpdate) {
				set({ error: errorUpdate.message, loading: false })
				return
			}

			// get previous value of user in the store
			const userStore = useUser.getState().user
			if (!userStore) return
			set({ user: { ...userStore, banner_url: banner_url }, loading: false })

			toast.success("Votre banniére à été mis à jour avec succès")
		} catch (error) {
			set({
				error: "Erreur lors de la mise à jour de banniére",
				loading: false,
			})
		}
	},

	setIsFan: (isFan) => set({ isFan }),
	setFollowers: (followers) => set({ followers }),
	setSubscriptions: (subscriptions) => set({ subscriptions }),
}))
