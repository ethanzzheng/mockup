import React from "react";

const Mockups: React.FC = () => {
  const tourImage = "Attached_image2.png";
  const neonImage = "Attached_image.png";
  const marketImage = "Attached_image3.png";
  const hostImage = encodeURI("Screenshot 2026-02-05 at 4.53.37 PM.png");

  return (
    <div style={styles.page}>
      <div style={styles.pageInner}>
        <header style={styles.pageHeader}>
          <div style={styles.brandDot} />
          <div>
            <div style={styles.brandTitle}>Airbnb Experiences Mockups</div>
            <div style={styles.brandSubtitle}>
              High-fidelity visual mockups for host and guest flows
            </div>
          </div>
        </header>

        <section style={styles.screen}>
          <div style={styles.screenHeader}>
            <div style={styles.screenLabel}>Host Flow — Screen 1</div>
            <div style={styles.screenTitle}>Create Your Experience</div>
          </div>
          <div style={styles.contentGrid}>
            <div style={styles.formCard}>
              <div style={styles.formTitle}>Osaka Hidden Streets Walking Tour</div>
              <div style={styles.formGrid}>
                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Title</label>
                  <div style={styles.input}>Osaka Hidden Streets Walking Tour</div>
                </div>
                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Category</label>
                  <div style={styles.input}>Walking Tour</div>
                </div>
                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Duration</label>
                  <div style={styles.input}>2 hours</div>
                </div>
                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Group size</label>
                  <div style={styles.input}>Up to 8 guests</div>
                </div>
                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Meeting point</label>
                  <div style={styles.input}>Namba Station, Exit 14</div>
                </div>
              </div>
              <div style={styles.helperText}>
                Completing readiness guidance builds guest confidence and improves
                booking performance.
              </div>
              <div style={styles.buttonRow}>
                <button style={{ ...styles.buttonPrimary }}>Start Readiness Guide</button>
                <button style={styles.buttonSecondary}>Save draft</button>
              </div>
            </div>
            <div style={styles.previewCard}>
              <div style={styles.previewLabel}>Preview</div>
              <div
                style={{
                  ...styles.previewImage,
                  backgroundImage: `url("${tourImage}")`,
                }}
              />
              <div style={styles.previewBody}>
                <div style={styles.previewTitle}>Osaka Hidden Streets Walking Tour</div>
                <div style={styles.previewMeta}>
                  Walking Tour · 2 hours · English + Japanese
                </div>
                <div style={styles.previewBadge}>Private Guide Expert</div>
              </div>
            </div>
          </div>
        </section>

        <section style={styles.screen}>
          <div style={styles.screenHeader}>
            <div style={styles.screenLabel}>Host Flow — Screen 2</div>
            <div style={styles.screenTitle}>Readiness Guide</div>
          </div>
          <div style={styles.twoColumn}>
            <div style={styles.chatCard}>
              <div style={styles.chatHeader}>
                <div style={styles.chatTitle}>Readiness Guide</div>
                <div style={styles.chatSubtle}>Guided prompts for your walking tour</div>
              </div>
              <div style={styles.chatBody}>
                {[
                  "How do you keep the route safe and set pacing for different fitness levels?",
                  "What is your weather contingency plan if it rains?",
                  "Describe accessibility considerations for guests with mobility needs.",
                  "Share any cultural etiquette guests should know.",
                  "Set expectations for what guests should bring and wear.",
                ].map((text, index) => (
                  <div key={text} style={styles.chatBubbleRow}>
                    <div style={styles.chatBubbleIndex}>{index + 1}</div>
                    <div style={styles.chatBubble}>{text}</div>
                  </div>
                ))}
              </div>
              <div style={styles.chatFooter}>
                <button style={styles.buttonPrimary}>Generate improved description</button>
              </div>
            </div>
            <div style={styles.checklistCard}>
              <div style={styles.checklistHeader}>Completion checklist</div>
              <div style={styles.checklistItem}>
                <span style={styles.checkIcon}>✓</span>
                Route safety & pacing
              </div>
              <div style={styles.checklistItem}>
                <span style={styles.checkIcon}>✓</span>
                Weather contingency plan
              </div>
              <div style={styles.checklistItem}>
                <span style={styles.checkIcon}>●</span>
                Accessibility considerations
              </div>
              <div style={styles.checklistItem}>
                <span style={styles.checkIcon}>●</span>
                Cultural etiquette
              </div>
              <div style={styles.checklistItem}>
                <span style={styles.checkIcon}>●</span>
                Guest expectations
              </div>
            </div>
          </div>
        </section>

        <section style={styles.screen}>
          <div style={styles.screenHeader}>
            <div style={styles.screenLabel}>Host Flow — Screen 3</div>
            <div style={styles.screenTitle}>Publish & Trust Badge</div>
          </div>
            <div style={styles.publishGrid}>
            <div style={styles.publishCard}>
              <div style={styles.publishSectionTitle}>Before</div>
              <div style={styles.publishText}>
                A short walk around Osaka to see local spots and try snacks.
              </div>
              <div style={styles.publishSectionTitle}>After</div>
              <div style={styles.publishText}>
                Explore Osaka’s hidden streets at a relaxed pace with a local host,
                learning neighborhood stories, tasting seasonal snacks, and getting
                guidance on etiquette and accessibility.
              </div>
            </div>
            <div style={styles.badgeCard}>
              <div style={styles.badgeTitle}>Private Guide Expert</div>
              <div style={styles.badgePill}>
                <span style={styles.badgeIcon}>✓</span> Private Guide Expert
              </div>
              <div style={styles.badgeNote}>
                A human reviewer verifies category guidelines before the badge
                appears.
              </div>
              <div style={styles.disclaimer}>
                Category expertise indicates completion of Airbnb’s readiness
                guidance and a reviewer check for category guidelines.
              </div>
              <button style={{ ...styles.buttonPrimary, marginTop: 16 }}>
                Submit for review
              </button>
            </div>
          </div>
        </section>

        <section style={styles.screen}>
          <div style={styles.screenHeader}>
            <div style={styles.screenLabel}>Guest View — Search Results</div>
            <div style={styles.screenTitle}>Experiences in Osaka</div>
          </div>
          <div style={styles.filterRow}>
            <div style={styles.filterChip}>Readiness Verified</div>
          </div>
          <div style={styles.cardGrid}>
            {[
              {
                title: "Osaka Hidden Streets Walking Tour",
                price: "$42",
                duration: "2 hours",
                language: "English + Japanese",
                rating: "4.9 · 18 reviews",
                badge: "Private Guide Expert",
                image: tourImage,
              },
              {
                title: "Neon Night Food Crawl",
                price: "$58",
                duration: "3 hours",
                language: "English",
                rating: "4.8 · 32 reviews",
                badge: "Night Food Host Pro",
                image: neonImage,
              },
              {
                title: "Osaka Morning Markets",
                price: "$36",
                duration: "2.5 hours",
                language: "English",
                rating: "4.7 · 21 reviews",
                badge: "Market Host Specialist",
                image: marketImage,
              },
            ].map((card) => (
              <div key={card.title} style={styles.experienceCard}>
                <div
                  style={{
                    ...styles.cardImage,
                    backgroundImage: `url("${card.image}")`,
                  }}
                />
                <div style={styles.cardBody}>
                  <div style={styles.cardBadge}>{card.badge}</div>
                  <div style={styles.cardTitle}>{card.title}</div>
                  <div style={styles.cardMeta}>
                    {card.duration} · {card.language}
                  </div>
                  <div style={styles.cardMeta}>{card.rating}</div>
                  <div style={styles.cardPrice}>{card.price} / guest</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={styles.screen}>
          <div style={styles.screenHeader}>
            <div style={styles.screenLabel}>Guest View — Experience Detail</div>
            <div style={styles.screenTitle}>Experience Detail Header</div>
          </div>
          <div style={styles.detailHeader}>
            <div style={styles.detailLeft}>
              <div
                style={{
                  ...styles.detailHero,
                  backgroundImage: `url("${tourImage}")`,
                }}
              />
              <div style={styles.detailTitle}>Osaka Hidden Streets Walking Tour</div>
              <div style={styles.hostRow}>
                <div
                  style={{
                    ...styles.hostAvatar,
                    backgroundImage: `url("${hostImage}")`,
                  }}
                />
                <div style={styles.hostInfo}>
                  <div style={styles.hostName}>Hosted by Mei Tanaka</div>
                  <div style={styles.hostMeta}>Local guide · 6 years hosting</div>
                </div>
              </div>
            </div>
            <div style={styles.detailActions}>
              <div style={styles.badgeWithTooltip}>
                <div style={styles.badgePill}>
                  <span style={styles.badgeIcon}>✓</span> Private Guide Expert
                </div>
                <div style={styles.tooltip}>
                  This host completed category guidance and a reviewer check. Not
                  a safety guarantee.
                </div>
                <div style={styles.disclaimer}>
                  Category expertise indicates completion of Airbnb’s readiness
                  guidance and a reviewer check for category guidelines.
                </div>
              </div>
              <button style={styles.buttonPrimary}>Reserve</button>
            </div>
          </div>
          <div style={styles.expectationsCard}>
            <div style={styles.expectationsTitle}>What to expect</div>
            <ul style={styles.expectationsList}>
              <li>Relaxed 2-hour walk with frequent photo stops.</li>
              <li>Local street snacks and hidden alleyway stories.</li>
              <li>Guidance on etiquette for shrines and local shops.</li>
              <li>Rain backup route and covered arcade options.</li>
            </ul>
          </div>
        </section>

      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  page: {
    fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    background: "#FFFFFF",
    color: "#222222",
    minHeight: "100vh",
  },
  pageInner: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "32px 28px 64px",
    display: "flex",
    flexDirection: "column",
    gap: 32,
  },
  pageHeader: {
    display: "flex",
    alignItems: "center",
    gap: 16,
  },
  brandDot: {
    width: 36,
    height: 36,
    background: "#FF385C",
    borderRadius: 18,
  },
  brandTitle: {
    fontSize: 20,
    fontWeight: 600,
    letterSpacing: "-0.01em",
  },
  brandSubtitle: {
    fontSize: 14,
    color: "#6A6A6A",
  },
  screen: {
    background: "#FFFFFF",
    border: "1px solid #E8E8E8",
    borderRadius: 24,
    padding: 28,
    boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: 24,
  },
  screenHeader: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  screenLabel: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: "0.12em",
    color: "#888888",
    fontWeight: 600,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: 600,
    letterSpacing: "-0.01em",
  },
  contentGrid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: 24,
  },
  formCard: {
    border: "1px solid #EDEDED",
    borderRadius: 20,
    padding: 24,
    display: "flex",
    flexDirection: "column",
    gap: 16,
    background: "#FFFFFF",
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 600,
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 16,
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  label: {
    fontSize: 12,
    color: "#777777",
    fontWeight: 600,
  },
  input: {
    border: "1px solid #E5E5E5",
    borderRadius: 12,
    padding: "12px 14px",
    background: "#FAFAFA",
    fontSize: 14,
  },
  helperText: {
    fontSize: 13,
    color: "#6F6F6F",
  },
  buttonRow: {
    display: "flex",
    gap: 12,
  },
  buttonPrimary: {
    background: "#FF385C",
    color: "#FFFFFF",
    border: "none",
    borderRadius: 999,
    padding: "12px 20px",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
  },
  buttonSecondary: {
    background: "#FFFFFF",
    color: "#222222",
    border: "1px solid #E2E2E2",
    borderRadius: 999,
    padding: "12px 20px",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
  },
  previewCard: {
    border: "1px solid #EFEFEF",
    borderRadius: 20,
    padding: 16,
    display: "flex",
    flexDirection: "column",
    gap: 12,
    background: "#FFFFFF",
  },
  previewLabel: {
    fontSize: 12,
    color: "#777777",
    fontWeight: 600,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  },
  previewImage: {
    height: 140,
    borderRadius: 16,
    background:
      "linear-gradient(135deg, rgba(230,230,230,1) 0%, rgba(212,212,212,1) 100%)",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  previewBody: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: 600,
  },
  previewMeta: {
    fontSize: 13,
    color: "#666666",
  },
  previewBadge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    background: "#FFF1F3",
    color: "#FF385C",
    fontSize: 12,
    fontWeight: 600,
    padding: "6px 12px",
  },
  twoColumn: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: 24,
  },
  chatCard: {
    border: "1px solid #EFEFEF",
    borderRadius: 20,
    padding: 20,
    background: "#FFFFFF",
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  chatHeader: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  chatTitle: {
    fontSize: 16,
    fontWeight: 600,
  },
  chatSubtle: {
    fontSize: 13,
    color: "#6F6F6F",
  },
  chatBody: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  chatBubbleRow: {
    display: "flex",
    gap: 12,
    alignItems: "flex-start",
  },
  chatBubbleIndex: {
    width: 28,
    height: 28,
    borderRadius: 14,
    background: "#FFF1F3",
    color: "#FF385C",
    fontWeight: 600,
    fontSize: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  chatBubble: {
    background: "#F8F8F8",
    borderRadius: 16,
    padding: "12px 14px",
    fontSize: 14,
    color: "#333333",
    flex: 1,
  },
  chatFooter: {
    display: "flex",
    justifyContent: "flex-end",
  },
  checklistCard: {
    border: "1px solid #EFEFEF",
    borderRadius: 20,
    padding: 20,
    background: "#FFFFFF",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  checklistHeader: {
    fontSize: 14,
    fontWeight: 600,
    color: "#444444",
  },
  checklistItem: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontSize: 14,
    color: "#444444",
  },
  checkIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    background: "#F4F4F4",
    color: "#FF385C",
    fontWeight: 700,
    fontSize: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  publishGrid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: 24,
  },
  publishCard: {
    border: "1px solid #EFEFEF",
    borderRadius: 20,
    padding: 20,
    background: "#FFFFFF",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  publishSectionTitle: {
    fontSize: 13,
    fontWeight: 600,
    color: "#777777",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
  },
  publishText: {
    fontSize: 14,
    lineHeight: 1.6,
    color: "#2F2F2F",
  },
  badgeCard: {
    border: "1px solid #EFEFEF",
    borderRadius: 20,
    padding: 20,
    background: "#FFFFFF",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  badgeTitle: {
    fontSize: 14,
    fontWeight: 600,
  },
  badgePill: {
    alignSelf: "flex-start",
    borderRadius: 999,
    background: "#FFF1F3",
    color: "#FF385C",
    fontWeight: 600,
    fontSize: 13,
    padding: "8px 14px",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
  },
  badgeIcon: {
    width: 18,
    height: 18,
    borderRadius: 9,
    background: "#FF385C",
    color: "#FFFFFF",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
  },
  badgeNote: {
    fontSize: 13,
    color: "#6F6F6F",
  },
  disclaimer: {
    fontSize: 12,
    color: "#8A8A8A",
    lineHeight: 1.5,
  },
  filterRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  filterChip: {
    padding: "8px 14px",
    borderRadius: 999,
    border: "1px solid #E2E2E2",
    background: "#FAFAFA",
    fontSize: 13,
    fontWeight: 600,
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 20,
  },
  experienceCard: {
    border: "1px solid #EFEFEF",
    borderRadius: 20,
    overflow: "hidden",
    background: "#FFFFFF",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 10px 26px rgba(0,0,0,0.06)",
  },
  cardImage: {
    height: 140,
    background:
      "linear-gradient(135deg, rgba(230,230,230,1) 0%, rgba(210,210,210,1) 100%)",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  cardBody: {
    padding: 16,
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  cardBadge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    background: "#FFF1F3",
    color: "#FF385C",
    fontSize: 11,
    fontWeight: 600,
    padding: "4px 10px",
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 600,
  },
  cardMeta: {
    fontSize: 12,
    color: "#6F6F6F",
  },
  cardPrice: {
    fontSize: 13,
    fontWeight: 600,
  },
  detailHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: 24,
    alignItems: "flex-start",
  },
  detailLeft: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
    flex: 1,
  },
  detailHero: {
    height: 200,
    borderRadius: 20,
    background:
      "linear-gradient(135deg, rgba(232,232,232,1) 0%, rgba(208,208,208,1) 100%)",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  detailTitle: {
    fontSize: 26,
    fontWeight: 600,
    marginBottom: 12,
  },
  hostRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  hostAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    background:
      "linear-gradient(135deg, rgba(224,224,224,1) 0%, rgba(200,200,200,1) 100%)",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  hostInfo: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  hostName: {
    fontSize: 14,
    fontWeight: 600,
  },
  hostMeta: {
    fontSize: 12,
    color: "#6F6F6F",
  },
  detailActions: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
    alignItems: "flex-end",
    maxWidth: 320,
  },
  badgeWithTooltip: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    alignItems: "flex-end",
  },
  tooltip: {
    border: "1px solid #EFEFEF",
    borderRadius: 12,
    padding: "10px 12px",
    fontSize: 12,
    color: "#555555",
    background: "#FFFFFF",
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  },
  expectationsCard: {
    border: "1px solid #EFEFEF",
    borderRadius: 20,
    padding: 20,
    background: "#FFFFFF",
  },
  expectationsTitle: {
    fontSize: 16,
    fontWeight: 600,
    marginBottom: 12,
  },
  expectationsList: {
    margin: 0,
    paddingLeft: 18,
    color: "#4F4F4F",
    lineHeight: 1.6,
    fontSize: 14,
  },
};

export default Mockups;
