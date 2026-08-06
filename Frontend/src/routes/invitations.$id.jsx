import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { invitationService } from "../services/invitation.service";
import { templateService } from "../services/template.service";
import { templateRegistry } from "../templates/templateRegistry";
import { RoyalWeddingTemplate } from "../templates/weddingTemplates/RoyalWeddingTemplate";

// Import custom components
import { Modal } from "../components/common/Modal";
import { LoadingSkeleton } from "../components/common/LoadingSkeleton";

export const Route = createFileRoute("/invitations/$id")({
  component: LiveInvitation,
});

function LiveInvitation() {
  const { id } = Route.useParams();
  const [invitation, setInvitation] = useState(null);
  const [template, setTemplate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // RSVP Modal and Form States
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [attendance, setAttendance] = useState("yes");
  const [guestCount, setGuestCount] = useState(1);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  useEffect(() => {
    async function loadInvite() {
      try {
        const invite = await invitationService.getInvitationById(id);
        setInvitation(invite);

        const tpls = await templateService.getTemplates();
        const tpl = tpls.find((t) => t._id === invite.templateId);
        setTemplate(tpl);
      } catch (err) {
        console.error("Error loading invitation page", err);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }
    loadInvite();
  }, [id]);

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    setRsvpSubmitted(true);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0d0d12]">
        <div className="text-center space-y-6">
          <LoadingSkeleton type="avatar" className="mx-auto" />
          <LoadingSkeleton type="text" className="mx-auto w-48" />
        </div>
      </div>
    );
  }

  if (notFound || !invitation) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0d0d12] px-4">
        <div className="max-w-md text-center space-y-6 glass p-10 border border-gold/20 rounded-[2.5rem]">
          <span className="text-5xl">✉️</span>
          <h2 className="font-display text-3xl text-foreground">Invitation Not Found</h2>
          <p className="text-sm text-foreground/50 leading-relaxed font-serif italic">
            The private invitation URL you followed may have expired or been deactivated by the host studio.
          </p>
          <Link to="/" className="btn-gold btn-gold-hover !py-2.5 !px-6 text-xs uppercase tracking-widest inline-block">
            Create Your Own
          </Link>
        </div>
      </div>
    );
  }

  const { eventDetails, images, music } = invitation;
  const TemplateComponent = templateRegistry[template?.templateCode] || RoyalWeddingTemplate;

  return (
    <div className="relative min-h-screen">
      <TemplateComponent
        eventDetails={eventDetails}
        images={images}
        music={music}
        onRsvpClick={() => setIsRsvpOpen(true)}
      />

      {/* RSVP Modal */}
        <Modal
          isOpen={isRsvpOpen}
          onClose={() => setIsRsvpOpen(false)}
          title="Confirm Attendance"
        >
          {rsvpSubmitted ? (
            <div className="text-center space-y-4 py-6">
              <span className="text-4xl block">🥂</span>
              <h4 className="font-display text-xl text-emerald-400">RSVP Registered</h4>
              <p className="text-xs text-foreground/70 leading-relaxed max-w-sm mx-auto font-serif italic">
                Thank you. Your response has been successfully logged with the host studio. We look forward to celebrating together.
              </p>
              <button
                onClick={() => setRsvpSubmitted(false)}
                className="text-[10px] uppercase tracking-widest text-gold font-semibold hover:underline block mx-auto pt-2"
              >
                Modify Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleRsvpSubmit} className="space-y-6 py-2">
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-widest text-[#F8F6F2]/60 font-semibold">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter guest name..."
                  className="w-full rounded-2xl border border-white/10 bg-[#16161c] px-4 py-3 text-xs text-foreground placeholder:text-foreground/35 outline-none focus:border-gold/50 transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-[10px] uppercase tracking-widest text-[#F8F6F2]/60 font-semibold">
                    Attendance
                  </label>
                  <select
                    value={attendance}
                    onChange={(e) => setAttendance(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-[#16161c] px-4 py-3 text-xs text-foreground outline-none focus:border-gold/50 cursor-pointer transition-colors"
                  >
                    <option value="yes">Will Attend</option>
                    <option value="no">Cannot Attend</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] uppercase tracking-widest text-[#F8F6F2]/60 font-semibold">
                    Guests Count
                  </label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    disabled={attendance === "no"}
                    className="w-full rounded-2xl border border-white/10 bg-[#16161c] px-4 py-3 text-xs text-foreground outline-none focus:border-gold/50 cursor-pointer disabled:opacity-40 transition-colors"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="btn-gold btn-gold-hover w-full py-3.5 text-xs uppercase tracking-widest font-semibold cursor-pointer"
              >
                Submit Response
              </button>
            </form>
          )}
        </Modal>
      </div>
    );
  }
