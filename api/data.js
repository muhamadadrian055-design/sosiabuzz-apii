let donations = []

export default function handler(req, res) {

    if (req.method === "GET") {

        return res.status(200).json({
            status: "success",
            data: donations
        })
    }

    if (req.method === "POST") {

        const body = req.body || {}

        const donator =
            body.username ||
            "Anonymous"

        const amount =
            Number(body.amount) ||
            0

        donations.unshift({
            donator,
            amount,
            timestamp: Date.now()
        })

        return res.status(200).json({
            success: true
        })
    }

    return res.status(405).json({
        error: "Method not allowed"
    })
}
