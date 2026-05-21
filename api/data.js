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

            console.log(body)

            const donator =
                body.username ||
                "Anonymous"

            const amount =
                Number(body.amount) ||
                0

            donations.unshift({
                donator: donator,
                amount: amount,
                timestamp: Date.now()
            })

            return res.status(200).json({
                success: true
            })

        } catch (err) {

            return res.status(500).json({
                error: err.message
            })
        }
    }

    return res.status(405).json({
        error: "Method not allowed"
    })
}
