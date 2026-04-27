import { defineStore } from 'pinia'
import { useSupabase } from '~/utils/supabase.js'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    profile: null,
    loading: true,
    showAuthModal: false,
    authMode: 'login',
    _initialized: false,
  }),

  getters: {
    isLoggedIn: (state) => !!state.user,
    displayName: (state) => state.profile?.username || state.user?.email?.split('@')[0] || 'Guest',
    avatarUrl: (state) => state.profile?.avatar_url || null,
    ceoRank: (state) => state.profile?.ceo_rank || 'Rookie',
    gamesPlayed: (state) => state.profile?.games_played || 0,
    bestScore: (state) => state.profile?.best_score || 0,
  },

  actions: {
    async init() {
      // Prevent registering the listener multiple times
      if (this._initialized) return
      this._initialized = true

      const supabase = useSupabase()
      this.loading = true

      // Get existing session (handles page refresh + returning users)
      const { data: { session } } = await supabase.auth.getSession()
      if (session?.user) {
        this.user = session.user
        await this.fetchProfile()
      }

      this.loading = false

      // Listen for ALL auth events going forward
      supabase.auth.onAuthStateChange(async (event, session) => {
        console.log('[Auth]', event, session?.user?.email)

        if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') {
          if (session?.user) {
            this.user = session.user
            await this.fetchProfile()
            this.showAuthModal = false
          }
        } else if (event === 'SIGNED_OUT') {
          this.user = null
          this.profile = null
          this._initialized = false // allow re-init after logout
        }
      })
    },

    async fetchProfile() {
      if (!this.user) return
      const supabase = useSupabase()
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', this.user.id)
        .single()
      if (data) this.profile = data
      else if (error) console.warn('[Auth] Profile fetch error:', error.message)
    },

    async loginWithGoogle() {
      const supabase = useSupabase()
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })
      if (error) throw error
    },

    async loginWithEmail(email, password) {
      const supabase = useSupabase()
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      // Manually trigger profile fetch since onAuthStateChange may fire before store is ready
      if (data.user) {
        this.user = data.user
        await this.fetchProfile()
        this.showAuthModal = false
      }
      return data
    },

    async signupWithEmail(email, password, username) {
      const supabase = useSupabase()
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: username } },
      })
      if (error) throw error
      // Auto-login if email confirmation is disabled in Supabase
      if (data.session?.user) {
        this.user = data.session.user
        await this.fetchProfile()
        this.showAuthModal = false
      }
      return data
    },

    async logout() {
      const supabase = useSupabase()
      this._initialized = false
      await supabase.auth.signOut()
    },

    openAuth(mode = 'login') {
      this.authMode = mode
      this.showAuthModal = true
    },

    closeAuth() {
      this.showAuthModal = false
    },
  },
})
