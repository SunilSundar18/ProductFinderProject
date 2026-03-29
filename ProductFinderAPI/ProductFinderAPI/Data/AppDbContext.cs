using Microsoft.EntityFrameworkCore;
using ProductFinderAPI.Models;

namespace ProductFinderAPI.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Product> Products { get; set; }
    public DbSet<Vendor> Vendors { get; set; }
    public DbSet<ProductVendor> ProductVendors { get; set; }
}