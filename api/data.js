let donations = []

export default function handler(req, res) {

    // =====================================
    // ROBLOX AMBIL DATA
    // =====================================

    if (req.method === "GET") {

        return res.status(200).json({
            status: "success",
            data: donations
        })
    }

    // =====================================
    // SOCIABUZZ KIRIM DATA
    // =====================================

    if (req.method === "POST") {

        try {

            const body = req.body || {}

            const donator =
                body?.username ||
                body?.data?.donator_name ||
                "Anonymous"

            const amount =
                Number(body?.price) ||
                Number(body?.data?.amount_raw) ||
                0

            donations.unshift({
                donator: donator,
                amount: amount,
                timestamp: Date.now()
            })

            console.log("Donation:", donator, amount)

            return res.status(200).json({
                success: true
            })

        } catch (err) {

            return res.status(500).json({
                error: err.message
            })
        }
    }

    // =====================================
    // METHOD SALAH
    // =====================================

    return res.status(405).json({
        error: "Method not allowed"
    })
}
