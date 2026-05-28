function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #07142b 0%, #0d2f57 50%, #0b3d2e 100%)",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      {/* NAVBAR */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "30px 60px",
        }}
      >
        <h1 style={{ fontSize: "38px" }}>NovaBank</h1>

        <div
          style={{
            display: "flex",
            gap: "40px",
            fontSize: "18px",
          }}
        >
          <p>Home</p>
          <p>Features</p>
          <p>Cards</p>
          <p>Contact</p>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "80px 60px",
          flexWrap: "wrap",
        }}
      >
        {/* LEFT SIDE */}
        <div style={{ maxWidth: "600px" }}>
          <h1
            style={{
              fontSize: "90px",
              lineHeight: "95px",
              marginBottom: "30px",
            }}
          >
            Smart Banking
            <br />
            For The Future
          </h1>

          <p
            style={{
              fontSize: "28px",
              color: "#cbd5e1",
              lineHeight: "45px",
              marginBottom: "40px",
            }}
          >
            Manage your money, payments, savings and investments all in one
            modern banking platform.
          </p>

          <button
            style={{
              padding: "18px 45px",
              backgroundColor: "#7CFF00",
              border: "none",
              borderRadius: "14px",
              fontSize: "20px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Get Started
          </button>
        </div>

        {/* RIGHT SIDE CARD */}
        <div
          style={{
            width: "420px",
            height: "260px",
            backgroundColor: "#7CFF00",
            borderRadius: "30px",
            padding: "40px",
            color: "#111",
            boxShadow: "0px 0px 40px rgba(124,255,0,0.4)",
          }}
        >
          <h2 style={{ marginBottom: "60px" }}>NovaBank Premium</h2>

          <h1 style={{ fontSize: "60px", marginBottom: "50px" }}>
            $24,580
          </h1>

          <p style={{ letterSpacing: "4px", fontSize: "20px" }}>
            **** **** **** 2048
          </p>
        </div>
      </div>

      {/* FEATURES */}
      <div
        style={{
          padding: "80px 60px",
          backgroundColor: "#07111f",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "55px",
            marginBottom: "70px",
          }}
        >
          Why Choose NovaBank
        </h1>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            flexWrap: "wrap",
          }}
        >
          {/* CARD 1 */}
          <div
            style={{
              backgroundColor: "#0f1c2e",
              width: "320px",
              padding: "35px",
              borderRadius: "25px",
            }}
          >
            <h2
              style={{
                fontSize: "30px",
                marginBottom: "20px",
              }}
            >
              Instant Transfers
            </h2>

            <p
              style={{
                color: "#94a3b8",
                lineHeight: "32px",
                fontSize: "18px",
              }}
            >
              Send and receive money instantly anywhere in the world with zero
              hidden fees.
            </p>
          </div>

          {/* CARD 2 */}
          <div
            style={{
              backgroundColor: "#0f1c2e",
              width: "320px",
              padding: "35px",
              borderRadius: "25px",
            }}
          >
            <h2
              style={{
                fontSize: "30px",
                marginBottom: "20px",
              }}
            >
              Secure Banking
            </h2>

            <p
              style={{
                color: "#94a3b8",
                lineHeight: "32px",
                fontSize: "18px",
              }}
            >
              Your account is protected with advanced security and encrypted
              transactions.
            </p>
          </div>

          {/* CARD 3 */}
          <div
            style={{
              backgroundColor: "#0f1c2e",
              width: "320px",
              padding: "35px",
              borderRadius: "25px",
            }}
          >
            <h2
              style={{
                fontSize: "30px",
                marginBottom: "20px",
              }}
            >
              Smart Analytics
            </h2>

            <p
              style={{
                color: "#94a3b8",
                lineHeight: "32px",
                fontSize: "18px",
              }}
            >
              Track spending, investments, savings and financial growth with
              powerful insights.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App