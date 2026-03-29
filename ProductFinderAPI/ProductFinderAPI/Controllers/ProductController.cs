using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProductFinderAPI.Data;

namespace ProductFinderAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductController : ControllerBase
{
    private readonly AppDbContext _context;

    public ProductController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/product
    [HttpGet]
    public async Task<IActionResult> GetProducts()
    {
        return Ok(await _context.Products.ToListAsync());
    }

    // GET: api/product/filter
    [HttpGet("filter")]
    public async Task<IActionResult> Filter(string brand, decimal? maxPrice)
    {
        var query = _context.Products.AsQueryable();

        if (!string.IsNullOrEmpty(brand))
            query = query.Where(p => p.Brand == brand);

        if (maxPrice.HasValue)
            query = query.Where(p => p.Price <= maxPrice);

        return Ok(await query.ToListAsync());
    }

    // GET: api/product/1
    [HttpGet("{id}")]
    public async Task<IActionResult> GetDetails(int id)
    {
        var product = await _context.Products.FindAsync(id);

        var vendors = await _context.ProductVendors
            .Where(v => v.ProductId == id)
            .ToListAsync();

        return Ok(new { product, vendors });
    }
}