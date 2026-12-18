
import { useEffect, useState } from "react";
import { Button, Input } from "@printnest/shared-ui";
import { api } from "@printnest/shared-ui/services/api";
import { getToken } from "../utils/jwt";
import { useAuth } from "../auth/AuthContext";

function Profile() {
  const { user, updateProfile } = useAuth();

  const [profile, setProfile] = useState({
    first_name: "",
    last_name: "",
    email: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await api.get("/api/accounts/profile/", {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        });

        setProfile({
          first_name: data.first_name || "",
          last_name: data.last_name || "",
          email: data.email || "",
        });
      } catch (err) {
        setError(err.message || "Unable to load profile.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (event) => {
    setProfile({
      ...profile,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    try {
      await updateProfile({
        first_name: profile.first_name,
        last_name: profile.last_name,
      });

      setMessage("Profile updated successfully.");
    } catch (err) {
      setError(err.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="page-container">
        <p>Loading profile...</p>
      </section>
    );
  }

  return (
    <section className="page-container">
      <h1>My Profile</h1>
      <p>Manage your account information.</p>

      <form className="content-card" onSubmit={handleSubmit}>
        {error && (
          <p className="error-message" role="alert">{error}</p>
        )}

        {message && (
          <p className="text-green-600" role="status">{message}</p>
        )}

        <Input
          label="First Name"
          name="first_name"
          value={profile.first_name}
          onChange={handleChange}
          required
        />

        <Input
          label="Last Name"
          name="last_name"
          value={profile.last_name}
          onChange={handleChange}
          required
        />

        <Input
          label="Email Address"
          type="email"
          name="email"
          value={profile.email}
          disabled
        />

        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </form>
    </section>
  );
}

export default Profile;
