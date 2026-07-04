import React, { useState } from 'react'

const Toggle = ({ checked, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className={`relative h-6 w-11 rounded-full transition-colors ${
      checked ? 'bg-blue-600' : 'bg-gray-300'
    }`}
    aria-pressed={checked}
  >
    <span
      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
        checked ? 'translate-x-5' : 'translate-x-0.5'
      }`}
    />
  </button>
)

const Settings = () => {
  const [form, setForm] = useState({ name: 'Abdullah', username: 'abdullah', bio: '' })
  const [prefs, setPrefs] = useState({ emailNotifs: true, darkMode: false, privateAccount: false })
  const [saved, setSaved] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const prefRows = [
    { key: 'emailNotifs', label: 'Email notifications', desc: 'Receive updates in your inbox' },
    { key: 'darkMode', label: 'Dark mode', desc: 'Use a darker theme' },
    { key: 'privateAccount', label: 'Private account', desc: 'Only approved followers see your posts' },
  ]

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold">Settings</h1>

      {/* Profile settings */}
      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
      >
        <h2 className="mb-4 text-lg font-semibold">Edit profile</h2>
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-gray-700">Name</span>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-gray-700">Username</span>
            <input
              type="text"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-gray-700">Bio</span>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Tell people about yourself..."
              className="resize-none rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </label>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            Save changes
          </button>
          {saved && <span className="text-sm text-green-600">Saved!</span>}
        </div>
      </form>

      {/* Preferences */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Preferences</h2>
        <div className="flex flex-col divide-y divide-gray-100">
          {prefRows.map((row) => (
            <div key={row.key} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium text-gray-800">{row.label}</p>
                <p className="text-xs text-gray-500">{row.desc}</p>
              </div>
              <Toggle
                checked={prefs[row.key]}
                onChange={(val) => setPrefs({ ...prefs, [row.key]: val })}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Settings
