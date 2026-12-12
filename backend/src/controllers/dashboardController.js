const User = require("../models/User");
const Order = require("../models/Order");

// Dashboard Statistics
exports.states = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });

    const orders = await Order.find()
      .select("amount status createdAt")
      .lean();

    const now = new Date();

    const startThisMonth = new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    );

    const startNextMonth = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      1
    );

    const startPreviousMonth = new Date(
      now.getFullYear(),
      now.getMonth() - 1,
      1
    );

    const current = await Order.aggregate([
      {
        $match: {
          createdAt: {
            $gte: startThisMonth,
            $lt: startNextMonth
          },
          status: { $ne: "cancelled" }
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" }
        }
      }
    ]);

    const previous = await Order.aggregate([
      {
        $match: {
          createdAt: {
            $gte: startPreviousMonth,
            $lt: startThisMonth
          },
          status: { $ne: "cancelled" }
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" }
        }
      }
    ]);

    const totalorder = orders.map(order => ({
      ...order,
      id: order._id,
      currentmonthsale: current[0]?.total || 0,
      previousmonthsale: previous[0]?.total || 0
    }));

    res.json({
      totalusers: users,
      totalorder
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




// Sales Overview - January to December
exports.sales = async (req, res) => {
  try {
    const now = new Date();
    const year = now.getFullYear();

    const startOfYear = new Date(year, 0, 1);
    const startOfNextYear = new Date(year + 1, 0, 1);

    const months = [
      "Jan", "Feb", "Mar", "Apr",
      "May", "Jun", "Jul", "Aug",
      "Sep", "Oct", "Nov", "Dec"
    ];

    const result = await Order.aggregate([
      {
        $match: {
          createdAt: {
            $gte: startOfYear,
            $lt: startOfNextYear
          },
          status: { $ne: "cancelled" }
        }
      },
      {
        $group: {
          _id: {
            month: { $month: "$createdAt" }
          },
          sales: { $sum: "$amount" }
        }
      }
    ]);

    const salesData = months.map((month, index) => {
      const found = result.find(
        item => item._id.month === index + 1
      );

      return {
        name: month,
        sales: found ? found.sales : 0
      };
    });

    res.json(salesData);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
