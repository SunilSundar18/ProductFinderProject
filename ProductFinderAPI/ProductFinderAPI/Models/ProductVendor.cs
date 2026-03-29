namespace ProductFinderAPI.Models;

public class ProductVendor
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public int VendorId { get; set; }
    public decimal Price { get; set; }
    public int Stock { get; set; }
}